import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { FaSave, FaTimes, FaArrowLeft, FaEdit } from "react-icons/fa";

import { getModuleById, updateModule } from "../../../services/moduleService";
import Toast from '../../../components/Toast';
import PopupMessage from '../../../components/PopupMessage';

const EditModule = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [formData, setFormData] = useState({
    intitule: "",
    heuresTotales: "",
    heuresCours: "",
    heuresTD: "",
    heuresTP: "",
    NbrheurSortie: "",
    semestre: "",
    sortie: "",
    avecSortie: false
  });
  const [filieres, setFilieres] = useState([]);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });

  useEffect(() => {
    const fetchModule = async () => {
      try {
        setLoading(true);
        const data = await getModuleById(id);
        setFormData({
          ...data,
          sortie: data.avecSortie ? 'avec' : 'sans',
          NbrheurSortie: data.NbrheurSortie || ''
        });
      } catch (err) {
        setError(err.message);
        alert("Erreur lors du chargement des données");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchModule();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'sortie') {
      setFormData((prev) => ({
        ...prev,
        sortie: value,
        NbrheurSortie: value === 'avec' ? prev.NbrheurSortie : '',
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const payload = {
      intitule: formData.intitule,
      heuresTotales: parseInt(formData.heuresTotales) || 0,
      heuresCours: parseInt(formData.heuresCours) || 0,
      heuresTD: parseInt(formData.heuresTD) || 0,
      heuresTP: parseInt(formData.heuresTP) || 0,
      NbrheurSortie: formData.sortie === 'avec' ? parseInt(formData.NbrheurSortie) || 0 : 0,
      semestre: formData.semestre,
      avecSortie: formData.sortie === 'avec'
    };

    try {
      await updateModule(id, payload);
      setPopup({ open: true, type: 'success', message: 'Module modifié avec succès' });
      setTimeout(() => {
        navigate('/module');
      }, 2000);
    } catch (err) {
      setToast({ open: true, type: 'error', message: 'Erreur lors de la modification du module' });
    } finally {
      setLoading(false);
    }
  };

  // if (loading) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center">
  //       <div className="text-xl">Chargement...</div>
  //     </div>
  //   );
  // }

  return (
    <div className="min-h-screen flex">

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
        <div className="flex-1 p-10">
          <div className="w-full bg-white shadow-md p-8 border border-blue-100">
            <div className="flex items-center gap-4 mb-8">
              <button
                onClick={() => navigate("/module")}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
              >
                <FaArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <h2 className="text-2xl font-bold text-gray-700">
                Modifier Module
              </h2>
            </div>
            {error && <div className="mb-4 p-3 bg-red-200 text-red-800 rounded">{error}</div>}

            <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
              {/* Copy all form fields from AddModule but use formData instead of module */}
              <div className="flex flex-col">
                <label className="mb-1 text-gray-600">Intitulé du module *</label>
                <input
                  type="text"
                  name="intitule"
                  value={formData.intitule}
                  onChange={handleChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-gray-600">Heures Totales *</label>
                <input
                  type="number"
                  name="heuresTotales"
                  value={formData.heuresTotales}
                  onChange={handleChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-gray-600">Heures de Cours *</label>
                <input
                  type="number"
                  name="heuresCours"
                  value={formData.heuresCours}
                  onChange={handleChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-gray-600">Heures de TD *</label>
                <input
                  type="number"
                  name="heuresTD"
                  value={formData.heuresTD}
                  onChange={handleChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-gray-600">Heures de TP *</label>
                <input
                  type="number"
                  name="heuresTP"
                  value={formData.heuresTP}
                  onChange={handleChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-gray-600">Semestre *</label>
                <input
                  type="text"
                  name="semestre"
                  value={formData.semestre}
                  onChange={handleChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
                  required
                />
              </div>

              <div className="flex flex-col">
                <label className="mb-1 text-gray-600">Type de sortie</label>
                <select
                  name="sortie"
                  value={formData.sortie}
                  onChange={handleChange}
                  className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
                >
                  <option value="sans">Sans sortie</option>
                  <option value="avec">Avec sortie</option>
                </select>
              </div>

              {formData.sortie === 'avec' && (
                <div className="flex flex-col">
                  <label className="mb-1 text-gray-600">Nombre d'heures de sortie</label>
                  <input
                    type="number"
                    name="NbrheurSortie"
                    value={formData.NbrheurSortie}
                    onChange={handleChange}
                    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
                  />
                </div>
              )}

              <div className="col-span-2 flex justify-end space-x-4 pt-4">
                <button
                  type="button"
                  onClick={() => navigate('/module')}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
                >
                  Enregistrer les modifications
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

  );
};

export default EditModule;