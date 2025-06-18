const API_URL = process.env.REACT_APP_API_URL;
console.log("API_URL is", API_URL);

const getHeaders = (includeAuth = true) => {
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  if (includeAuth) {
    const token = localStorage.getItem('access_token');
    if (token) {
      headers['Authorization'] = token.startsWith('Bearer ') ? token : `Bearer ${token}`;
    }
  }

  return headers;
};

const getAuthHeaders = () => {
  const token = localStorage.getItem("access_token");
  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${token}`,
  };
};

export const authService = {
  async registerUser(fullData) {
    try {
      const response = await fetch(`${API_URL}/register`, {
        method: 'POST',
        headers: getHeaders(false),
        body: JSON.stringify(fullData),
        credentials: 'include'
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error || 'Registration failed');
      }

      return await response.json();
    } catch (error) {
      console.error('Register error:', error);
      throw error;
    }
  },

  async verifyCode(email, code) {
    try {
      const response = await fetch(`${API_URL}/verify-code?email=${email}&code=${code}`, {
        method: "POST"
      });

      const text = await response.text();

      // Si la réponse est vide, gérer le cas
      if (!text) {
        throw new Error("Réponse vide du serveur");
      }

      // Tenter de parser le texte en JSON
      let data;
      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("La réponse n'est pas un JSON valide");
      }

      // Si la réponse n'est pas OK, gérer l'erreur
      if (!response.ok) {
        if (data.message?.includes('already verified')) {
          return { success: true, message: data.message, alreadyVerified: true };
        }
        throw new Error(data.message || 'Échec de la vérification');
      }

      return { success: true, message: data.message || 'Email vérifié avec succès', ...data };
    } catch (error) {
      console.error('Erreur de vérification du code:', error);
      throw error;
    }
  },

  async loginUser(credentials) {
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: getHeaders(false),
        body: JSON.stringify(credentials)
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error || 'Échec de la connexion');
      }

      const data = await response.json();

      if (data.access_token) {
        localStorage.setItem('access_token', data.access_token);
      }

      return data;
    } catch (error) {
      console.error('Erreur de connexion:', error);
      throw error;
    }
  },

  getRegistrationToken() {
    return localStorage.getItem('registrationToken');
  },

  setRegistrationToken(token) {
    localStorage.setItem('registrationToken', token);
  },

  clearRegistrationToken() {
    localStorage.removeItem('registrationToken');
  },

  logout() {
    localStorage.removeItem('access_token');
  },

  async forgotPassword(email) {
    try {
      const response = await fetch(`${API_URL}/forgot-password`, {
        method: 'POST',
        headers: getHeaders(false),
        body: JSON.stringify({ email })
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error || 'Échec de l\'envoi des instructions de réinitialisation');
      }

      return await response.json();
    } catch (error) {
      console.error('Erreur de mot de passe oublié:', error);
      throw error;
    }
  }
};

export const fetchCurrentUser = async () => {
  const response = await fetch(`${API_URL}/me`, {
    method: 'GET',
     headers: getAuthHeaders(),
    credentials: 'include' 
  });

  if (!response.ok) {
    throw new Error('Failed to fetch user');
  }

  return response.json();
};

export default authService;
