import { Mail, Lock, LogIn } from 'lucide-react';
import logoFst from '../../assets/logo_fst.png';
import { useNavigate } from 'react-router-dom';
import  authService  from '../../services/authservice';
import { Eye, EyeOff } from 'lucide-react';
import { useState, useEffect } from 'react';
import Toast from '../../components/Toast';

export default function LoginPage() {
    const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [toast, setToast] = useState({ open: false, type: 'success', message: '' });

  useEffect(() => {
  const rememberedEmail = localStorage.getItem('rememberedEmail');
  if (rememberedEmail) {
    setFormData(prev => ({
      ...prev,
      email: rememberedEmail,
      rememberMe: true
    }));
  }
}, []);

  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

const handleSubmit = async (e) => {
  e.preventDefault();
  try {
    const response = await authService.loginUser(formData);

    if (response.access_token) {
      // Store token in localStorage or sessionStorage based on rememberMe
      if (formData.rememberMe) {
        localStorage.setItem('token', response.access_token);
      } else {
        sessionStorage.setItem('token', response.access_token);
      }

      // Store email if rememberMe is checked
      if (formData.rememberMe) {
        localStorage.setItem('rememberedEmail', formData.email);
      } else {
        localStorage.removeItem('rememberedEmail');
      }

      navigate('/dashboard');
    } else {
      setToast({ open: true, type: 'error', message: response.message || 'Échec de la connexion : Erreur inconnue' });
    }
  } catch (error) {
    setToast({ open: true, type: 'error', message: error.response?.data?.message || error.message });
  }
};


  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex items-center justify-center p-4">
      {toast.open && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast({ ...toast, open: false })}
        />
      )}
      <div className="max-w-md w-full bg-white p-6 rounded-lg shadow-xl border border-blue-100">
        <div className="text-center mb-4">
          <div className="flex justify-center mb-4">
            <img src={logoFst} alt="Faculté des Sciences et Techniques" className="h-16" />
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Connexion</h2>
          <p className="text-gray-500 mb-4 text-sm">Connectez-vous à votre compte</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <Mail size={16} className="text-gray-400" />
              </div>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Entrez votre email"
                className="w-full pl-9 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Mot de passe</label>
       <div className="relative">
      <div className="absolute left-3 top-1/2 -translate-y-1/2">
        <Lock size={16} className="text-gray-400" />
      </div>
      <input
        type={showPassword ? "text" : "password"}
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Entrez votre mot de passe"
        className="w-full pl-9 pr-10 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
        required
      />
      <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
      >
        {showPassword ? (
          <EyeOff size={16} />
        ) : (
          <Eye size={16} />
        )}
      </button>
    </div>
            <div className="flex justify-between items-center mt-2">
              <label className="flex items-center text-sm text-gray-600">
                <input
                  type="checkbox"
                  name="rememberMe"
                  checked={formData.rememberMe}
                  onChange={handleChange}
                  className="mr-2"
                />
                Se souvenir de moi
              </label>
              <a href="/forgot-password" className="text-sm text-blue-600 hover:underline">
                Mot de passe oublié ?
              </a>
            </div>
          </div>

          <div className="mt-4">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors flex items-center justify-center text-sm font-medium"
            >
              <LogIn size={16} className="mr-2" />
              Se connecter
            </button>
          </div>
        </form>

        <div className="text-center mt-4 text-xs text-gray-600">
          Vous n'avez pas de compte ?
          <a href="/register" className="ml-1 text-blue-600 hover:text-blue-800 font-medium">
            Inscrivez-vous
          </a>
        </div>
      </div>
    </div>
  );
}