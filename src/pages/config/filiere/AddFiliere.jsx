import React, { useState } from "react";
import { createFiliere } from "../../../services/filiereService"; 
import { useNavigate } from "react-router-dom";
import Toast from '../../../components/Toast';
import PopupMessage from '../../../components/PopupMessage';

function AddFiliereForm() {
  const navigate = useNavigate();
  const [filiere, setFiliere] = useState({
    nom: "",
    cycle: "Licence",
    etat: "Active",
    nombreSemestre: "",
    capacite: "",
    niveauAdmission: "",
    dateCreation: "",
    responsable: "",
    departement: "",
    description: "",
  });
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });

  const token = localStorage.getItem('access_token');

  const handleChange = (e) => {
    setFiliere({ ...filiere, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setToast({ open: true, type: 'error', message: "Vous devez être connecté pour ajouter une filière" });
      return;
    }

    try {
      await createFiliere(filiere);
      setPopup({ open: true, type: 'success', message: 'Filière ajoutée avec succès' });
      setTimeout(() => {
        navigate('/filiere');
      }, 2000);
    } catch (error) {
      setToast({ open: true, type: 'error', message: error.message || 'Erreur lors de l\'ajout de la filière' });
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="flex-1 p-10">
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
            onOk={() => {
              setPopup({ ...popup, open: false });
              navigate('/filiere');
            }}
          />
        )}
        <h2 className="text-2xl font-bold mb-6 text-gray-700">
          Ajouter une Nouvelle Filière
        </h2>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
          <div className="flex flex-col">
            <label className="mb-1 text-gray-600">Nom de la Filière *</label>
            <input
              type="text"
              name="nom"
              value={filiere.nom}
              onChange={handleChange}
              required
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-gray-600">Cycle / Grade *</label>
            <select
              name="cycle"
              value={filiere.cycle}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
            >
              <option value="Licence">Licence</option>
              <option value="Master">Master</option>
              <option value="Ingénieur">Ingénieur</option>
              <option value="DEUST">DEUST</option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-gray-600">État *</label>
            <select
              name="etat"
              value={filiere.etat}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
            >
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="En cours d'accréditation">
                En cours d'accréditation
              </option>
            </select>
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-gray-600">Nombre de Semestres</label>
            <input
              type="number"
              name="nombreSemestre"
              value={filiere.nombreSemestre}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-gray-600">Capacité</label>
            <input
              type="number"
              name="capacite"
              value={filiere.capacite}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-gray-600">Niveau d'Admission</label>
            <input
              type="text"
              name="niveauAdmission"
              value={filiere.niveauAdmission}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-gray-600">Date de Création</label>
            <input
              type="date"
              name="dateCreation"
              value={filiere.dateCreation}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-gray-600">Responsable</label>
            <input
              type="text"
              name="responsable"
              value={filiere.responsable}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div className="flex flex-col">
            <label className="mb-1 text-gray-600">Département</label>
            <input
              type="text"
              name="departement"
              value={filiere.departement}
              onChange={handleChange}
              className="px-4 py-2 border border-gray-300 rounded-lg"
            />
          </div>

          <div className="flex flex-col col-span-2">
            <label className="mb-1 text-gray-600">Description</label>
            <textarea
              name="description"
              value={filiere.description}
              onChange={handleChange}
              rows="4"
              className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
            ></textarea>
          </div>

          <div className="col-span-2 flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={() => navigate('/filiere')}
              className="bg-gray px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Enregistrer la Filière
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddFiliereForm;
