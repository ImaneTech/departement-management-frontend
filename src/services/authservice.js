import axios from 'axios';

const API_URL = 'http://localhost:8080/api'; 

// Create axios instance with default config
const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token && !config.url.includes('/register') && !config.url.includes('/login')  && !config.url.includes('/verify-code') && !config.url.includes('/forgot-password') && !config.url.includes('/reset-password')) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});


export const authService = {
  // // Personal Info Step
  // async savePersonalInfo(userData) {
  //   try {
  //     const response = await api.post('/register', userData, {
  //       headers: {
  //         'Content-Type': 'application/json',
  //          'Accept' : 'application/json'
  //       },
  //       withCredentials: true // Add this if you're using cookies
  //     });
  //     return response.data;
  //   } catch (error) {
  //     throw error.response?.data || error.message;
  //   }
  // },

  // // Password Setup Step
  // async savePasswordInfo(passwordData) {
  //   try {
  //     const response = await api.post('/register', passwordData, {
  //       headers: {
  //         'Content-Type': 'application/json',
  //          'Accept' : 'application/json'
  //       },
  //       withCredentials: true // Add this if you're using cookies
  //     });
  //     return response.data;
  //   } catch (error) {
  //     throw error.response?.data || error.message;
  //   }
  // },

  // // Department Selection Step
  // async saveDepartmentInfo(departmentData) {
  //   try {
  //     const response = await api.post('/register', departmentData, {
  //       headers : {
  //         'Content-Type' : 'application/json',
  //         'Accept' : 'application/json'
  //         },
  //       withCredentials: true // Add this if you're using cookies
  //     });
  //     return response.data;
  //   } catch (error) {
  //     throw error.response?.data || error.message;
  //   }
  // },
  async registerUser(fullData) {
  try {
    const response = await api.post('/register', fullData, {
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
      },
      withCredentials: true
    });
    return response.data;
  } catch (error) {
    throw error.response?.data || error.message;
  }
},

  // Email Verification
async verifyCode(email, code) {
  try {
    const response = await api.post('/verify-code', null, {
      params: { email, code },
      headers: {
        'Accept': 'application/json, text/plain',
      },
    });

    // Axios automatically handles JSON responses
    return {
      success: true,
      message: 'Email verified successfully',
      ...response.data
    };

  } catch (error) {
    console.error("verifyCode error:", error);
    // Check if the error message indicates the user is already verified
    const errorMessage = error.response?.data?.message || 
                        (typeof error.response?.data === 'string' ? error.response.data : 'Verification failed');
    
    if (errorMessage.includes('already verified')) {
      // Return success if user is already verified
      return {
        success: true,
        message: errorMessage,
        alreadyVerified: true
      };
    }
    
    throw new Error(errorMessage);
  }
}
,



  // Login
  async loginUser(credentials) {
    try {
      const response = await api.post('/login', credentials);
      if (response.data.token) {
        localStorage.setItem('token', response.data.token);
      }
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get Registration Token
  getRegistrationToken() {
    return localStorage.getItem('registrationToken');
  },

  // Set Registration Token
  setRegistrationToken(token) {
    localStorage.setItem('registrationToken', token);
  },

  // Clear Registration Token
  clearRegistrationToken() {
    localStorage.removeItem('registrationToken');
  },

  // Logout
  logout() {
    localStorage.removeItem('token');
  }
,
  // Forgot Password

  forgotPassword: async (email) => {
    try {
      const response = await fetch(`${API_URL}/forgot-password`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email }),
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
export default authService;

