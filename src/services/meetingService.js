const API_URL = process.env.REACT_APP_API_URL;

export const fetchUpcomingMeetings = async () => {
  try {
    const token = localStorage.getItem('access_token');
    if (!token) {
      throw new Error('Aucun token trouvé');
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
    console.log('Réponse du serveur (fetch):', data);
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
      throw new Error('Aucun token trouvé dans le localStorage. L\'utilisateur n\'est peut-être pas connecté.');
    }

    const response = await fetch(`${API_URL}/reunions/etat/a_venir`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      credentials: 'include'
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({ message: 'Aucun message d\'erreur fourni par le serveur.' }));
      throw new Error(`Erreur lors de la récupération des compteurs du tableau de bord: ${response.status} ${response.statusText} - ${errorData.message}`);
    }

    const data = await response.json();
    console.log('Données des cartes (fetch):', data);
    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des données du tableau de bord:', error);
    throw error;
  }
};