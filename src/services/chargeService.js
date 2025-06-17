const API_URL = process.env.REACT_APP_API_URL;

const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.text();
    throw new Error(error || `HTTP error! status: ${response.status}`);
  }
  return response.json();
};

const fetchWithRetry = async (url, options = {}, retries = 3) => {
  try {
    const response = await fetch(url, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${localStorage.getItem('access_token')}`,
        ...options.headers,
      },
    });
    return await handleResponse(response);
  } catch (error) {
    if (retries > 0 && error.message.includes('Failed to fetch')) {
      console.log(`Retrying... ${retries} attempts left`);
      await new Promise(resolve => setTimeout(resolve, 1000)); // Wait 1 second before retry
      return fetchWithRetry(url, options, retries - 1);
    }
    throw error;
  }
};

const chargeService = {
    // Récupérer toutes les charges horaires
    getAllCharges: async () => {
        try {
            return await fetchWithRetry(`${API_URL}/charges`);
        } catch (error) {
            console.error('Erreur lors de la récupération des charges:', error);
            throw new Error('Impossible de se connecter au serveur. Veuillez vérifier que le serveur est en cours d\'exécution.');
        }
    },

    // Récupérer les charges par enseignant
    getChargesByEnseignant: async (enseignantId) => {
        try {
            return await fetchWithRetry(`${API_URL}/charges/enseignant/${enseignantId}`);
        } catch (error) {
            console.error(`Erreur lors de la récupération des charges de l'enseignant ${enseignantId}:`, error);
            throw error;
        }
    },

    // Récupérer les charges par coordinateur
    getChargesByCoordinateur: async (coordinateurId) => {
        try {
            return await fetchWithRetry(`${API_URL}/charges/coordinateur/${coordinateurId}`);
        } catch (error) {
            console.error(`Erreur lors de la récupération des charges du coordinateur ${coordinateurId}:`, error);
            throw error;
        }
    },

    // Créer une nouvelle charge horaire
    createCharge: async (chargeData) => {
        try {
            return await fetchWithRetry(`${API_URL}/charges`, {
                method: 'POST',
                body: JSON.stringify(chargeData),
            });
        } catch (error) {
            console.error('Erreur lors de la création de la charge:', error);
            throw error;
        }
    },

    // Créer plusieurs charges horaires
    createMultipleCharges: async (chargesData) => {
        try {
            return await fetchWithRetry(`${API_URL}/charges`, {
                method: 'POST',
                body: JSON.stringify(chargesData),
            });
        } catch (error) {
            console.error('Erreur lors de la création des charges:', error);
            throw error;
        }
    },

    // Récupérer les filières
    fetchFilieres: async () => {
        try {
            return await fetchWithRetry(`${API_URL}/filieres`);
        } catch (error) {
            console.error('Erreur lors de la récupération des filières:', error);
            throw new Error('Impossible de se connecter au serveur. Veuillez vérifier que le serveur est en cours d\'exécution.');
        }
    },

    // Récupérer les modules
    fetchModules: async () => {
        try {
            return await fetchWithRetry(`${API_URL}/modules`);
        } catch (error) {
            console.error('Erreur lors de la récupération des modules:', error);
            throw error;
        }
    },

    // Récupérer les enseignants
    fetchEnseignants: async () => {
        try {
            return await fetchWithRetry(`${API_URL}/enseignant`);
        } catch (error) {
            console.error('Erreur lors de la récupération des enseignants:', error);
            throw error;
        }
    }
};

const token = localStorage.getItem('access_token');
export const fetchFilieres = async () => {
  const response = await fetch('http://localhost:8080/api/filieres',{
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${localStorage.getItem('access_token')}`,
    },
});
  if (!response.ok) throw new Error('Failed to fetch filières');
  return response.json();
};
/*
export const fetchModules = async (token) => {
  const response = await fetch('http://localhost:8080/api/modules', {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Failed to fetch modules');

  return response.json();
};*/
//************************* */
// Dans chargeService.js
export const fetchModules = async (token) => {
  const response = await fetch(`${API_URL}/modules`, {
    headers: {
      'Authorization': `Bearer ${token}`,
      'Content-Type': 'application/json'
    }
  });
  if (!response.ok) throw new Error('Erreur lors du chargement des modules');
  return await response.json();
};
//**************************** */
export const fetchEnseignants = async (token) => {
  const response = await fetch('http://localhost:8080/api/enseignant', {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Failed to fetch enseignants');
  return response.json();
};

export const saveCharges = async ( token,payload) => {
  const response = await fetch(`${API_URL}/charges`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify(payload),
    credentials: 'include', 
  });
  if (!response.ok) throw new Error('Failed to post charges');
  return response.json();
};

export const checkModuleAffectation = async (token, { moduleId, session, filiereId }) => {
  try {
    const response = await fetch(`${API_URL}/charges/check-module`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ moduleId, session, filiereId }),
    });
    
    if (!response.ok) {
      throw new Error('Failed to check module affectation');
    }
    
    const data = await response.json();
    return data.isAffected;
  } catch (error) {
    console.error('Error checking module affectation:', error);
    throw error;
  }
};

export { chargeService};

export const fetchModulesByFiliere = async (token, filiereId) => {
  const response = await fetch(`${API_URL}/modules/filiere/${filiereId}`, {
    headers: {
      'Authorization': `Bearer ${token}`
    }
  });
  if (!response.ok) throw new Error('Erreur lors de la récupération des modules');
  return await response.json();
};

