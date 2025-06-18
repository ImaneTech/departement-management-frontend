import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { Eye, EyeOff } from "lucide-react";
import logoFst from "../../assets/logo_fst.png";
import PopupMessage from '../../components/PopupMessage';
import Toast from '../../components/Toast';

const API_URL = process.env.REACT_APP_API_URL;

function ResetPassword() {
  const query = new URLSearchParams(useLocation().search);
  const token = query.get("access_token");
  const navigate = useNavigate(); 

  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });

  const validatePassword = (password) => {
    // Au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial
    const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/;
    return regex.test(password);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setToast({ 
        open: true, 
        type: 'error', 
        message: 'Token de réinitialisation manquant ou invalide. Veuillez demander un nouveau lien de réinitialisation.' 
      });
      return;
    }

    if (!validatePassword(password)) {
      setToast({ 
        open: true, 
        type: 'error', 
        message: 'Le mot de passe doit comporter au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial.' 
      });
      return;
    }

    if (password !== confirmPassword) {
      setToast({ 
        open: true, 
        type: 'error', 
        message: 'Les mots de passe ne correspondent pas. Veuillez vérifier votre saisie.' 
      });
      return;
    }

    try {
      const response = await fetch(`${API_URL}/reset-password`, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({ token, newPassword: password }),
      });

      const data = await response.json();

      if (response.ok) {
        setPopup({ 
          open: true, 
          type: 'success', 
          message: 'Votre mot de passe a été réinitialisé avec succès. Vous allez être redirigé vers la page de connexion...' 
        });
        setTimeout(() => {
          setPopup({ ...popup, open: false });
          navigate('/login');
        }, 2000);
      } else {
        let errorMessage = 'La réinitialisation du mot de passe a échoué. ';
        if (response.status === 400) {
          errorMessage += 'Le token est invalide ou a expiré. Veuillez demander un nouveau lien de réinitialisation.';
        } else if (response.status === 401) {
          errorMessage += 'Vous n\'êtes pas autorisé à effectuer cette action.';
        } else {
          // Traduction des messages d'erreur courants du serveur
          const serverMessage = data.message || 'Veuillez réessayer.';
          const translatedMessage = serverMessage
            .replace('Invalid token', 'Token invalide')
            .replace('Token expired', 'Token expiré')
            .replace('Password reset failed', 'Échec de la réinitialisation du mot de passe')
            .replace('Invalid password format', 'Format de mot de passe invalide')
            .replace('User not found', 'Utilisateur non trouvé')
            .replace('Server error', 'Erreur serveur')
            .replace('Network error', 'Erreur réseau');
          errorMessage += translatedMessage;
        }
        setToast({ open: true, type: 'error', message: errorMessage });
      }
    } catch (err) {
      console.error('Erreur de réinitialisation:', err);
      setToast({ 
        open: true, 
        type: 'error', 
        message: "Une erreur s'est produite lors de la réinitialisation. Veuillez vérifier votre connexion et réessayer." 
      });
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex items-center justify-center p-4">
      {popup.open && (
        <PopupMessage
          type={popup.type}
          message={popup.message}
          onClose={() => setPopup({ ...popup, open: false })}
          onOk={() => {
            setPopup({ ...popup, open: false });
            navigate('/login');
          }}
        />
      )}
      {toast.open && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast({ ...toast, open: false })}
        />
      )}
      <div className="max-w-md w-full bg-white p-6 rounded-lg shadow-xl border border-blue-100 space-y-6">
      
      <div className="text-center">
        <div className="flex justify-center my-4">
          <img src={logoFst} alt="Faculté des Sciences et Techniques" className="h-16" />
        </div>
     
      </div>

        <h2 className="text-2xl font-bold text-center mb-6">Réinitialiser votre mot de passe</h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Nouveau mot de passe</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Confirmer le nouveau mot de passe</label>
            <div className="relative">
              <input
                type={showConfirmPassword ? "text" : "password"}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
                required
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
              >
                {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>
          </div>
          <button
            type="submit"
            className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition duration-200"
          >
            Réinitialiser le mot de passe
          </button>
        </form>
      </div>
    </div>
  );
}

export default ResetPassword;
