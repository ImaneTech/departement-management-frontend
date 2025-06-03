import { useState, useEffect } from 'react';
import { User, Mail, ChevronRight, Circle } from 'lucide-react';
import logoFst from '../../assets/logo_fst.png';
import Toast from '../../components/Toast';

export default function PersonalInfo({ initialData, onNext }) {
  const [formData, setFormData] = useState({
    lastName: '',
    firstName: '',
    email: '',
  });
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });

  // Populate form with initialData when component mounts or updates
  useEffect(() => {
    if (initialData) {
      setFormData({
        lastName: initialData.lastName || '',
        firstName: initialData.firstName || '',
        email: initialData.email || '',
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
    // Example: check for empty fields
    if (!formData.lastName || !formData.firstName || !formData.email) {
      setToast({ open: true, type: 'error', message: 'Tous les champs sont obligatoires.' });
      return;
    }
    onNext(formData); 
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
          <p className="text-gray-500 mb-4 text-sm">Remplissez vos informations personnelles</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Nom</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <User size={16} className="text-gray-400" />
              </div>
              <input
                type="text"
                name="lastName"
                value={formData.lastName}
                onChange={handleChange}
                placeholder="Entrez votre nom"
                className="w-full pl-9 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Prénom</label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <User size={16} className="text-gray-400" />
              </div>
              <input
                type="text"
                name="firstName"
                value={formData.firstName}
                onChange={handleChange}
                placeholder="Entrez votre prénom"
                className="w-full pl-9 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                required
              />
            </div>
          </div>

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
        <div className="flex items-center space-x-1 text-blue-600 font-semibold">
          <Circle size={18} className="fill-blue-600 text-blue" />
          <span>Données personnelles</span>
        </div>
        <div className="flex items-center space-x-1 text-gray-400">
          <Circle size={18} />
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