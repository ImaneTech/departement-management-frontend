import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import { getAllEnseignants, createEnseignant, deleteEnseignant } from "../../../services/enseignantService";
import { Button } from "../../../components/ui/button";
import Toast from "../../../components/Toast";
import PopupMessage from '../../../components/PopupMessage';

const AjouterEnseignant = () => {
  const navigate = useNavigate();
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [showToast, setShowToast] = useState(false);
  const [toastType, setToastType] = useState('success');
  const [loading, setLoading] = useState(false);
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });

  const token = localStorage.getItem('access_token');
  const [enseignant, setEnseignant] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
    dateNaissance: "",
    adresse: "",
    sexe: "Homme",
    status: "",
  });

  const handleChange = (e) => {
    setEnseignant({ ...enseignant, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage('');
    setLoading(true);

    if (!token) {
      setToastType('error');
      setSuccessMessage("Vous devez être connecté pour ajouter un enseignant.");
      setShowToast(true);
      setLoading(false);
      return;
    }

    if (enseignant.email && !/\S+@\S+\.\S+/.test(enseignant.email)) {
      setToastType('error');
      setSuccessMessage("Email invalide.");
      setShowToast(true);
      setLoading(false);
      return;
    }

    try {
      await createEnseignant(enseignant);
      setPopup({ open: true, type: 'success', message: 'Enseignant ajouté avec succès' });
      setTimeout(() => {
        navigate('/enseignant');
      }, 2000);
    } catch (err) {
      setToastType('error');
      setSuccessMessage("Erreur lors de l'ajout de l'enseignant.");
      setShowToast(true);
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    navigate('/enseignant');
  };

  return (
    <div className="min-h-screen flex">
      <div className="flex-1 p-10">
        <div className="flex items-center gap-4 mb-6">
          <button
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
            onClick={() => navigate('/enseignant')}
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold">Ajouter un enseignant</h1>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <div>
            <label htmlFor="nom" className="block font-semibold mb-1">Nom</label>
            <input id="nom" name="nom" type="text" placeholder="Entrer le nom" value={enseignant.nom} onChange={handleChange} className="border p-2 rounded w-full" />
          </div>

          <div>
            <label htmlFor="prenom" className="block font-semibold mb-1">Prénom</label>
            <input id="prenom" name="prenom" type="text" placeholder="Entrer le prénom" value={enseignant.prenom} onChange={handleChange} className="border p-2 rounded w-full" />
          </div>

         <div>
  <label htmlFor="telephone" className="block font-semibold mb-1">Téléphone</label>
  <input
    id="telephone"
    name="telephone"
    type="text"
    placeholder="Numéro de téléphone"
    value={enseignant.telephone}
    onChange={handleChange}
    className="border p-2 rounded w-full"
  />
</div>

          <div>
            <label htmlFor="email" className="block font-semibold mb-1">Email</label>
            <input id="email" name="email" type="email" placeholder="Adresse email" value={enseignant.email} onChange={handleChange} className="border p-2 rounded w-full" />
          </div>

          <div>
            <label htmlFor="dateNaissance" className="block font-semibold mb-1">Date de naissance</label>
            <input id="dateNaissance" name="dateNaissance" type="date" value={enseignant.dateNaissance} onChange={handleChange} className="border p-2 rounded w-full" />
          </div>

          <div>
            <label htmlFor="adresse" className="block font-semibold mb-1">Adresse</label>
            <input id="adresse" name="adresse" type="text" placeholder="Adresse" value={enseignant.adresse} onChange={handleChange} className="border p-2 rounded w-full" />
          </div>

          <div>
            <label className="block font-semibold mb-1">Sexe</label>
            <div className="space-x-4">
              <label>
                <input type="radio" name="sexe" value="Homme" checked={enseignant.sexe === 'Homme'} onChange={handleChange} /> Homme
              </label>
              <label>
                <input type="radio" name="sexe" value="Femme" checked={enseignant.sexe === 'Femme'} onChange={handleChange} /> Femme
              </label>
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-1">Statut</label>
            <div className="space-y-1">
              <label>
                <input type="radio" name="status" value="Permanent" checked={enseignant.status === 'Permanent'} onChange={handleChange} /> Permanent
              </label><br />
              <label>
                <input type="radio" name="status" value="Vacataire" checked={enseignant.status === 'Vacataire'} onChange={handleChange} /> Vacataire
              </label><br />
              <label>
                <input type="radio" name="status" value="DoctorantMoniteur" checked={enseignant.status === 'DoctorantMoniteur'} onChange={handleChange} /> Doctorant Moniteur
              </label>
            </div>
          </div>

          <div className="col-span-2 flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={handleReset}
              className="bg-gray px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              {loading ? "Enregistrement..." : "Enregistrer l'enseignant"}
            </button>
          </div>
        </form>
      </div>

      {showToast && (
        <Toast
          type={toastType}
          message={successMessage}
          onClose={() => setShowToast(false)}
        />
      )}

      {popup.open && (
        <PopupMessage
          type={popup.type}
          message={popup.message}
          onClose={() => setPopup({ ...popup, open: false })}
          onOk={() => {
            setPopup({ ...popup, open: false });
            navigate('/enseignant');
          }}
        />
      )}
    </div>
  );
};

export default AjouterEnseignant;
