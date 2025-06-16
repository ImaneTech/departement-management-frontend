import React, { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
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
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (password !== confirmPassword) {
      setToast({ open: true, type: 'error', message: 'Les mots de passe ne correspondent pas. Veuillez vérifier votre saisie.' });
      return;
    }

    try {
      const response = await fetch(`${API_URL}/reset-password`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token, newPassword: password }),
      });

      const data = await response.json();

      if (response.ok) {
        setPopup({ open: true, type: 'success', message: 'Votre mot de passe a été réinitialisé avec succès. Vous allez être redirigé vers la page de connexion...' });
        setTimeout(() => {
          setPopup({ ...popup, open: false });
          navigate('/login');
        }, 2000);
      } else {
        setToast({ open: true, type: 'error', message: data.message || 'La réinitialisation du mot de passe a échoué. Veuillez réessayer.' });
      }
    } catch (err) {
      setToast({ open: true, type: 'error', message: "Une erreur s'est produite lors de la réinitialisation. Veuillez réessayer ultérieurement." });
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
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              required
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Confirmer le nouveau mot de passe</label>
            <input
              type="password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="mt-1 w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500"
              required
            />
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
