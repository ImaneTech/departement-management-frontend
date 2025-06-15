import { useState, useEffect } from 'react';
import { Lock, ChevronRight, Eye, EyeOff, CheckCircle, Circle } from 'lucide-react';
import logoFst from '../../assets/logo_fst.png';
import Toast from '../../components/Toast';

export default function PasswordSetup({ initialData, onNext }) {
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [formData, setFormData] = useState({
    password: '',
    confirmPassword: '',
  });
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });

  // Populate form with initialData when component mounts or updates
  useEffect(() => {
    if (initialData) {
      setFormData({
        password: initialData.password || '',
        confirmPassword: initialData.confirmPassword || '',
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (formData.password !== formData.confirmPassword) {
      setToast({ open: true, type: 'error', message: 'Les mots de passe ne correspondent pas. Veuillez vérifier votre saisie.' });
      return;
    }
    if (formData.password.length < 8) {
      setToast({ open: true, type: 'error', message: 'Le mot de passe doit contenir au moins 8 caractères pour assurer la sécurité de votre compte.' });
      return;
    }
    onNext({ password: formData.password, confirmPassword: formData.confirmPassword });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex flex-col items-center justify-center p-4">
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
            <img 
              src={logoFst}
              alt="Faculté des Sciences et Techniques" 
              className="h-16" 
            />
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Inscription</h2>
          <p className="text-gray-500 mb-4 text-sm">Créez votre compte pour accéder au système</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Choisissez un mot de passe</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <Lock size={16} className="text-gray-400" />
              </div>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Entrer votre mot de passe"
                className="w-full pl-9 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-500"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
            <p className="text-xs text-gray-500 mt-1 ml-1">Doit comporter au moins 8 caractères</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Confirmer le mot de passe</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <Lock size={16} className="text-gray-400" />
              </div>
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Confirmer votre mot de passe"
                className="w-full pl-9 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-500"
              >
                {showConfirmPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>
          <div className="mt-4">
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors flex items-center justify-center text-sm font-medium"
            >
              <ChevronRight size={16} className="mr-2" />
              Suivant
            </button>
          </div>
        </form>
        <div className="text-center mt-4 text-xs text-gray-600">
          Vous avez déjà un compte ?
          <a href="/login" className="ml-1 text-blue-600 hover:text-blue-800 font-medium">
            Connectez-vous
          </a>
        </div>
      </div>
      {/* Step Indicator */}
      <div className="flex justify-center mt-6 space-x-6 text-sm">
        <div className="flex items-center space-x-1 text-blue-600">
          <CheckCircle size={18} />
          <span>Données personnelles</span>
        </div>
        <div className="flex items-center space-x-1 text-blue-600 font-semibold">
          <Circle size={18} className="fill-blue-600 text-blue" />
          <span>Mot de passe</span>
        </div>
        <div className="flex items-center space-x-1 text-gray-400">
          <Circle size={18} />
          <span>Département</span>
        </div>
      </div>
    </div>
  );
}