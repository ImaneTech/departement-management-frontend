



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

export const fetchModules = async (token) => {
  const response = await fetch('http://localhost:8080/api/modules', {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Failed to fetch modules');
  return response.json();
};

export const fetchEnseignants = async (token) => {
  const response = await fetch('http://localhost:8080/api/enseignant', {
    headers: { Authorization: `Bearer ${token}` },
  });
  if (!response.ok) throw new Error('Failed to fetch enseignants');
  return response.json();
};

export const saveCharges = async ( token,payload) => {
  const response = await fetch('http://localhost:8080/api/charges', {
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
