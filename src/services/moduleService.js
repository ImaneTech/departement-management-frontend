const API_URL = process.env.REACT_APP_API_URL + "/modules";

const getAuthHeaders = () => {
  const token = localStorage.getItem('access_token');
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

export const getAllModules = async () => {
  try {
    const response = await fetch(API_URL, {
      headers: getAuthHeaders(),
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error("Erreur lors du chargement des modules");
    }

    return await response.json();
  } catch (error) {
    console.error("Fetch modules error:", error);
    throw error;
  }
};

export const createModule = async (moduleData) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(moduleData),
      credentials: 'include',
    });

    if (!response.ok) {
      const message = await response.text();
      throw new Error(message);
    }

    return await response.json();
  } catch (error) {
    console.error('Erreur lors de la création du module:', error);
    throw error;
  }
};

export const deleteModule = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: "DELETE",
      headers: getAuthHeaders(),
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error("Erreur lors de la suppression");
    }

    return true;
  } catch (error) {
    console.error("Delete module error:", error);
    throw error;
  }
};

export const getModuleById = async (id) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      headers: getAuthHeaders(),
      method: 'GET',
      credentials: 'include',
    });
    if (!response.ok) throw new Error('Module non trouvé');
    return await response.json();
  } catch (error) {
    console.error('Fetch module error:', error);
    throw error;
  }
};

export const updateModule = async (id, moduleData) => {
  try {
    const response = await fetch(`${API_URL}/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(moduleData)
    });
    if (!response.ok) throw new Error('Erreur lors de la modification');
    return await response.json();
  } catch (error) {
    console.error('Update module error:', error);
    throw error;
  }
};
