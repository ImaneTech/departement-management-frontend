import { useState } from 'react';
import { Mail } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import authService from '../../services/authservice';
import logoFst from '../../assets/logo_fst.png';

export default function ForgotPassword() {
  const [email, setEmail] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const response = await authService.forgotPassword(email);
      setMessage('Instructions de réinitialisation envoyées à votre email.');
    } catch (error) {
      setMessage(error.message || 'Une erreur est survenue');
    } finally {
      setLoading(false);
    }
  };

return (
 <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex items-center justify-center p-4">
  <div className="max-w-md w-full bg-white p-6 rounded-lg shadow-xl border border-blue-100 space-y-6">
    
    <div className="text-center">
      <div className="flex justify-center my-4">
        <img src={logoFst} alt="Faculté des Sciences et Techniques" className="h-16" />
      </div>
    </div>

    <div className="text-center">
      <h2 className="text-xl font-semibold text-gray-700 mb-2">Réinitialisation du mot de passe</h2>
      <p className="text-sm text-gray-500">
        Veuillez entrer un nouveau mot de passe sécurisé pour votre compte.
      </p>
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
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Entrez votre email"
              className="w-full pl-9 py-2 border border-gray-300 rounded-md bg-gray-50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
        </div>

        {message && (
          <div className={`text-sm ${message.includes('erreur') ? 'text-red-600' : 'text-green-600'}`}>
            {message}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors"
        >
          {loading ? 'Envoi en cours...' : 'Réinitialiser le mot de passe'}
        </button>
      </form>
    </div>
  </div>
  );
}