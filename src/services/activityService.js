const API_URL = process.env.REACT_APP_API_URL;

export const fetchRecentActivities = async () => {
  try {
    const token = localStorage.getItem('access_token');
    if (!token) {
      throw new Error('Aucun token trouvé');
    }

    const response = await fetch(`${API_URL}/activity/recent`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      credentials: 'include'
    });

    if (!response.ok) {
      throw new Error(`Erreur lors de la récupération des activités récentes: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    console.log('Activités récentes (fetch):', data);
    return data;
  } catch (error) {
    console.error('Erreur lors de la récupération des activités récentes:', error);
    throw error;
  }
};