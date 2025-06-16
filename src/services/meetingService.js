const API_URL = process.env.REACT_APP_API_URL;

export const fetchUpcomingMeetings = async () => {
  try {
    const token = localStorage.getItem('access_token');
    if (!token) {
      throw new Error('No token found');
    }

    const response = await fetch(`${API_URL}/reunions/upcoming`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      credentials: 'include'
    });

    if (!response.ok) {
      throw new Error(`Erreur lors de la récupération des réunions: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('Réponse du serveur (fetch):', data); // Pour le débogage
    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des réunions:', error);
    throw error;
  }
};

export const fetchDashboardCounts = async () => {
  try {
    const token = localStorage.getItem('access_token');

    if (!token) {
      throw new Error('No token found in localStorage. User might not be logged in.');
    }

    const response = await fetch(`${API_URL}/reunions/etat/a_venir`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      credentials: 'include' // Important pour inclure les cookies/sessions si utilisés
    });

    if (!response.ok) {
      // Si la réponse n'est pas OK (ex: 401, 404, 500), lancer une erreur
      const errorData = await response.json().catch(() => ({ message: 'No error message provided by server.' }));
      throw new Error(`Failed to fetch dashboard counts: ${response.status} ${response.statusText} - ${errorData.message}`);
    }

    const data = await response.json();
    console.log('Données des cartes (fetch):', data); // Pour le débogage
    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des données du tableau de bord:', error);
    // Retourne des valeurs par défaut en cas d'erreur pour éviter que le composant ne plante
    return {
      ordersCount: 0,
      meetingsCount: 0,
      teachersCount: 0,
      filieresCount: 0,
    };
  }
};