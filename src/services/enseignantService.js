const API_URL = process.env.REACT_APP_API_URL + "/enseignant";

const getAuthHeaders = () => {
  const token = localStorage.getItem("access_token");
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};
export const getAllEnseignants = async () => {
  const res = await fetch(API_URL, {
 headers: getAuthHeaders(),
    credentials: "include",
  });
  if (!res.ok) throw new Error("Erreur lors de la récupération des enseignants");
  return await res.json();
};

export const createEnseignant = async (data) => {
  const res = await fetch(API_URL, {
    method: "POST",
    headers: {
      ...getAuthHeaders(),
      "Content-Type": "application/json",
    },
    credentials: "include",
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || "Erreur lors de l'ajout");
  }

  return res.json();
};

export const  deleteEnseignant = async (id) => {
  const res = await fetch(`${API_URL}/${id}`, {
 method: "DELETE",
    headers: getAuthHeaders(),
    credentials: "include",
  });
  if (!res.ok) {
    const errorText = await res.text();
    throw new Error(errorText || "Erreur lors de la suppression");
  }

};

export const getEnseignantById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      headers: getAuthHeaders(),
      credentials: "include",
      method: "GET",
    });

    if (!response.ok) {
      throw new Error("Enseignant non trouvé");
    }

    return await response.json();
  } catch (error) {
    console.error("Fetch enseignant error:", error);
    throw error;
  }
};

export const updateEnseignant = async (id, enseignantData) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "PUT",
      headers: getAuthHeaders(),
      body: JSON.stringify(enseignantData),
      credentials: "include",
    });

    if (!response.ok) {
      const error = await response.text();
      throw new Error(error || "Erreur lors de la modification");
    }

    return await response.json();
  } catch (error) {
    console.error("Update enseignant error:", error);
    throw error;
  }
};

export const fetchTeachersCount = async () => {
    try {
        const token = localStorage.getItem('access_token');
        const response = await fetch(`${API_URL}/count`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            credentials: 'include'
        });

        if (!response.ok) {
            throw new Error(`Erreur lors de la récupération du nombre d\'enseignants: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Erreur lors de la récupération du nombre d\'enseignants:', error);
        return 0;
    }
};

