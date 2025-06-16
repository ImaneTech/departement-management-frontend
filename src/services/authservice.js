// const API_URL = 'http://localhost:8080/api';
const API_URL = "https://department-management-backend-production.up.railway.app/api";

console.log('API_URL:', API_URL);

// Helper function for common headers
const getHeaders = (includeAuth = true) => {
  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  if (includeAuth) {
    const token = localStorage.getItem('access_token'); // Use 'access_token' consistently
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
        credentials: 'include' // keep if your API needs cookies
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

    // Lire la réponse en texte brut d'abord
    const text = await response.text();

    // Si la réponse est vide, gérer le cas
    if (!text) {
      throw new Error("Empty response from server");
    }

    // Tenter de parser le texte en JSON
    let data;
    try {
      data = JSON.parse(text);
    } catch {
      throw new Error("Response is not valid JSON");
    }

    // Si la réponse n'est pas OK, gérer l'erreur
    if (!response.ok) {
      if (data.message?.includes('already verified')) {
        return { success: true, message: data.message, alreadyVerified: true };
      }
      throw new Error(data.message || 'Verification failed');
    }

    return { success: true, message: data.message || 'Email verified successfully', ...data };

  } catch (error) {
    console.error('Verify code error:', error);
    throw error;
  }
}
,

  async loginUser(credentials) {
    try {
      const response = await fetch(`${API_URL}/login`, {
        method: 'POST',
        headers: getHeaders(false),
        body: JSON.stringify(credentials)
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(error || 'Login failed');
      }

      const data = await response.json();

      if (data.access_token) {
        // Store token without 'Bearer' prefix, add it only in headers
        localStorage.setItem('access_token', data.access_token);
      }

      return data;
    } catch (error) {
      console.error('Login error:', error);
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
    localStorage.removeItem('access_token'); // Remove 'access_token' on logout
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
        throw new Error(error || 'Failed to send reset instructions');
      }

      return await response.json();
    } catch (error) {
      console.error('Forgot password error:', error);
      throw error;
    }
  }
};




// export const fetchCurrentUser = async () => {
//   const response = await fetch(`${API_URL}/me`, {
//     method: 'GET',
//      headers: getAuthHeaders(),
//     credentials: 'include' 
//   });

//   if (!response.ok) {
//     throw new Error('Failed to fetch user');
//   }

//   return response.json();
// };





export default authService;
