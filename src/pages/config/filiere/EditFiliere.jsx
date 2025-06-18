import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getFiliereById, updateFiliere } from "../../../services/filiereService";
import Toast from '../../../components/Toast';
import PopupMessage from '../../../components/PopupMessage';
import { FaArrowLeft, FaEdit } from 'react-icons/fa';

const EditFiliere = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [filiere, setFiliere] = useState({
    nom: "",
    cycle: "",
    etat: "",
    nombreSemestre: "",
    capacite: "",
    niveauAdmission: "",
    dateCreation: "",
    responsable: "",
    departement: "",
    description: ""
  });
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });

  useEffect(() => {
    const fetchFiliereData = async () => {
      try {
        setLoading(true);
        const data = await getFiliereById(id);
        if (data.dateCreation) {
          data.dateCreation = new Date(data.dateCreation).toISOString().split('T')[0];
        }
        setFiliere(data);
      } catch (err) {
        setToast({ open: true, type: 'error', message: "Erreur lors du chargement de la filière" });
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchFiliereData();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFiliere(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateFiliere(id, filiere);
      setPopup({ open: true, type: 'success', message: 'Filière modifiée avec succès' });
      setTimeout(() => {
        navigate('/filiere');
      }, 2000);
    } catch (err) {
      setToast({ open: true, type: 'error', message: err.message || 'Erreur lors de la modification de la filière' });
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-xl">Chargement...</div>
      </div>
    );
  }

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
        <div className="w-full bg-white shadow-md p-8 border border-blue-100">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => navigate("/filiere")}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
            >
              <FaArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h2 className="text-2xl font-bold text-gray-700">
              Modifier la Filière
            </h2>
          </div>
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

            <div className="flex flex-col col">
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
    </div>
  );
}

export default EditFiliere;