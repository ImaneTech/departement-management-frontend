import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { createModule } from '../../../services/moduleService';
import { getAllFilieres } from '../../../services/filiereService'; // ✅ Import corrigé
import { FaSave, FaTimes } from "react-icons/fa";
import { ArrowLeft } from "lucide-react";

import Toast from '../../../components/Toast';
import PopupMessage from '../../../components/PopupMessage';

const AjouterModule = () => {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    intitule: '',
    heuresTotales: '',
    heuresCours: '',
    heuresTD: '',
    heuresTP: '',
    NbrheurSortie: '',
    semestre: '',
    sortie: '',
    filiereId: '',
  });

  const [filieres, setFilieres] = useState([]);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });

  useEffect(() => {
    const fetchFilieres = async () => {
      try {
        const data = await getAllFilieres(); // ✅ Fonction corrigée
        setFilieres(data);
      } catch (error) {
        console.error('Erreur lors du chargement des filières:', error);
        setToast({ open: true, type: 'error', message: 'Échec du chargement des filières.' });
      }
    };

    fetchFilieres();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {

      const payload = {
  module: {
    intitule: formData.intitule,
    // ... autres champs du module
     heuresTotales: parseInt(formData.heuresTotales) || 0,
        heuresCours: parseInt(formData.heuresCours) || 0,
        heuresTD: parseInt(formData.heuresTD) || 0,
        heuresTP: parseInt(formData.heuresTP) || 0,
        NbrheurSortie: formData.sortie === 'avec' ? parseInt(formData.NbrheurSortie) || 0 : 0,
        semestre: formData.semestre,
        avecSortie: formData.sortie === 'avec',
  },
  filiereId: formData.filiereId // Ceci doit être l'ID de la filière
};
      

      await createModule(payload);
      setPopup({ open: true, type: 'success', message: 'Module ajouté avec succès' });
      setTimeout(() => {
        navigate("/module");
      }, 2000);
    } catch (error) {
      console.error('Erreur lors de l\'ajout du module:', error);
      setToast({ open: true, type: 'error', message: 'Erreur lors de l\'ajout du module' });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      <div className="flex-1 p-10">
        <div className="flex items-center gap-4 mb-6">
          <button
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
            onClick={() => navigate('/module')}
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h2 className="text-2xl font-bold text-gray-700">
            Ajouter un Module
          </h2>
        </div>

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

        <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-md p-8 grid grid-cols-1 sm:grid-cols-2 gap-6 w-full">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Intitulé du module *
            </label>
            <input
              type="text"
              name="intitule"
              value={formData.intitule}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Filière *
            </label>
            <select
              name="filiereId"
              value={formData.filiereId}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Sélectionner une filière</option>
              {filieres.map((filiere) => (
                <option key={filiere.id} value={filiere.id}>
                  {filiere.nom}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Semestre *
            </label>
            <select
              name="semestre"
              value={formData.semestre}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="">Sélectionner un semestre</option>
              <option value="S1">Semestre 1</option>
              <option value="S2">Semestre 2</option>
              <option value="S3">Semestre 3</option>
              <option value="S4">Semestre 4</option>
              <option value="S5">Semestre 5</option>
              <option value="S6">Semestre 6</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Heures totales *
            </label>
            <input
              type="number"
              name="heuresTotales"
              value={formData.heuresTotales}
              onChange={handleChange}
              required
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Heures de cours *
            </label>
            <input
              type="number"
              name="heuresCours"
              value={formData.heuresCours}
              onChange={handleChange}
              required
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Heures de TD *
            </label>
            <input
              type="number"
              name="heuresTD"
              value={formData.heuresTD}
              onChange={handleChange}
              required
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Heures de TP *
            </label>
            <input
              type="number"
              name="heuresTP"
              value={formData.heuresTP}
              onChange={handleChange}
              required
              min="0"
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Type de sortie
            </label>
            <select
              name="sortie"
              value={formData.sortie}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
            >
              <option value="sans">Sans sortie</option>
              <option value="avec">Avec sortie</option>
            </select>
          </div>

          {formData.sortie === 'avec' && (
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Heures de sortie *
              </label>
              <input
                type="number"
                name="NbrheurSortie"
                value={formData.NbrheurSortie}
                onChange={handleChange}
                required
                min="0"
                className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
              />
            </div>
          )}

          <div className="flex justify-end space-x-4 pt-6 col-span-2">
            <button
              type="button"
              onClick={() => navigate('/module')}
              className="px-6 py-2 border border-gray-300 rounded-md hover:bg-gray-50"
            >
              Annuler
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-6 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 disabled:bg-gray-400"
            >
              {loading ? 'Enregistrement...' : 'Enregistrer'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AjouterModule;
