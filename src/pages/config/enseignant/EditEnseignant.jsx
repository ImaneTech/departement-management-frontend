import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEnseignantById, updateEnseignant } from "../../../services/enseignantService";
import Toast from '../../../components/Toast';
import PopupMessage from '../../../components/PopupMessage';
import { FaArrowLeft, FaEdit } from 'react-icons/fa';

const EditEnseignant = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });

  const [enseignant, setEnseignant] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    dateNaissance: "",
    adresse: "",
    sexe: "",
    status: ""
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const data = await getEnseignantById(id);
        if (data.dateNaissance) {
          data.dateNaissance = new Date(data.dateNaissance).toISOString().split('T')[0];
        }
        setEnseignant(data);
      } catch (err) {
        console.error(err);
        setToast({ open: true, type: 'error', message: 'Erreur lors du chargement des données' });
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchData();
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEnseignant((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateEnseignant(id, enseignant);
      setPopup({ open: true, type: 'success', message: 'Enseignant modifié avec succès' });
      setTimeout(() => navigate('/enseignant'), 2000);
    } catch (err) {
      setToast({ open: true, type: 'error', message: 'Erreur lors de la mise à jour' });
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 py-10 px-4">
      {toast.open && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast({ ...toast, open: false })}
        />
      )}
      {popup.open && (
        <PopupMessage
          type={popup.type}
          message={popup.message}
          onClose={() => setPopup({ ...popup, open: false })}
          onOk={() => setPopup({ ...popup, open: false })}
        />
      )}
      <div className="w-full bg-white shadow-md p-8 border border-blue-100">
        <div className="flex items-center gap-4 mb-8">
          <button
            onClick={() => navigate("/enseignant")}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
          >
            <FaArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h2 className="text-2xl font-bold text-gray-700">
            Modifier Enseignant
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <InputField label="Nom" name="nom" value={enseignant.nom} onChange={handleChange} />
          <InputField label="Prénom" name="prenom" value={enseignant.prenom} onChange={handleChange} />
          <InputField label="Téléphone" name="telephone" value={enseignant.telephone} onChange={handleChange} type="number" />
          <InputField label="Email" name="email" value={enseignant.email} onChange={handleChange} type="email" />
          <InputField label="Date de naissance" name="dateNaissance" value={enseignant.dateNaissance} onChange={handleChange} type="date" />
          <InputField label="Adresse" name="adresse" value={enseignant.adresse} onChange={handleChange} />

          <div>
            <label className="block font-semibold mb-1">Sexe</label>
            <div className="flex gap-4">
              {["Homme", "Femme"].map((val) => (
                <label key={val} className="flex items-center space-x-2">
                  <input type="radio" name="sexe" value={val} checked={enseignant.sexe === val} onChange={handleChange} />
                  <span>{val}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="block font-semibold mb-1">Statut</label>
            <div className="space-y-2">
              {["Permanent", "Vacataire", "DoctorantMoniteur"].map((val) => (
                <label key={val} className="flex items-center space-x-2">
                  <input type="radio" name="status" value={val} checked={enseignant.status === val} onChange={handleChange} />
                  <span>{val}</span>
                </label>
              ))}
            </div>
          </div>

          <div className="col-span-2 flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={() => navigate('/enseignant')}
              className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium disabled:bg-gray-400"
            >
              {loading ? 'Enregistrement...' : 'Enregistrer les modifications'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

const InputField = ({ label, name, value, onChange, type = "text" }) => (
  <div>
    <label htmlFor={name} className="block font-semibold mb-1">{label}</label>
    <input
      id={name}
      name={name}
      type={type}
      value={value}
      onChange={onChange}
      className="border border-gray-300 p-2 rounded w-full focus:outline-none focus:ring-2 focus:ring-blue-500"
      placeholder={`Entrer ${label.toLowerCase()}`}
    />
  </div>
);

export default EditEnseignant;
