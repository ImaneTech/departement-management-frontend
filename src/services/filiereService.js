const API_BASE = process.env.REACT_APP_API_URL + "/filieres";

const getAuthHeaders = () => {
  const token = localStorage.getItem("access_token");
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
    
  };
};

export const getAllFilieres = async () => {
  const response = await fetch(API_BASE, {
    headers: getAuthHeaders(),
    credentials: "include",
  });
  if (!response.ok) throw new Error("Erreur lors de la récupération des filières");
  return await response.json();
};

export const createFiliere = async (filiere) => {
  const response = await fetch(API_BASE, {
    method: "POST",
    headers: getAuthHeaders(),
    body: JSON.stringify(filiere),
    credentials: "include",
  });
  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Erreur HTTP: ${response.status} - ${errorText}`);
  }
};

export const deleteFiliere = async (id) => {
  try {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
      credentials: "include"
    });

    if (!response.ok) {
      const errorText = await response.text();
      if (response.status === 404) {
        throw new Error('Filière non trouvée');
      } else if (response.status === 403) {
        throw new Error('Vous n\'avez pas les droits pour supprimer cette filière');
      } else if (response.status === 409) {
        throw new Error('Cette filière ne peut pas être supprimée car elle est utilisée par d\'autres éléments');
      } else {
        throw new Error(`Erreur de suppression: ${errorText}`);
      }
    }
  } catch (error) {
    console.error('Delete filiere error:', error);
    throw error;
  }
};

export const getFiliereById = async (id) => {
  try {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: "GET",
      headers: getAuthHeaders(),
     
    });
  if (!response.ok) {
      if (response.status === 404) {
        throw new Error('Filière non trouvée');
      }
      const errorData = await response.text();
      throw new Error(errorData || 'Une erreur est survenue');
    }

    const data = await response.json();
    if (!data) {
      throw new Error('Données non trouvées');
    }

    return data;
  } catch (error) {
    console.error('Fetch filiere error:', error);
    throw error;
  }
};

export const updateFiliere = async (id, filiereData) => {
  try {
    const response = await fetch(`${API_BASE}/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(filiereData),
      credentials: "include",
    });
    if (!response.ok) throw new Error("Erreur lors de la modification");
    return await response.json();
  } catch (error) {
    console.error("Update filiere error:", error);
    throw error;
  }
};
// services/filiereService.js

export const getFilieres = async () => {
  try {
    const response = await fetch('/api/filieres'); // ⚠️ Adapte l'URL à ton backend
    if (!response.ok) {
      throw new Error(`Erreur serveur: ${response.status}`);
    }
    const data = await response.json();
    return data;
  } catch (error) {
    console.error("Erreur lors de la récupération des filières:", error);
    throw error; // Pour être attrapé par le composant appelant
  }
};

export const fetchFilieresCount = async () => {
    try {
        const token = localStorage.getItem('access_token');
        const response = await fetch(`${API_BASE}/count`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            credentials: 'include'
        });

        if (!response.ok) {
            throw new Error(`Erreur lors de la récupération du nombre de filières: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Erreur lors de la récupération du nombre de filières:', error);
        return 0;
    }
};
