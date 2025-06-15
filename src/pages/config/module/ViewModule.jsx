import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getModuleById } from "../../../services/moduleService";
import { FaEdit, FaArrowLeft } from "react-icons/fa";

import Toast from '../../../components/Toast';
import PopupMessage from '../../../components/PopupMessage';

const ViewModule = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [module, setModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });

  useEffect(() => {
    const fetchModule = async () => {
      try {
        const data = await getModuleById(id);
        setModule(data);
      } catch (err) {
        setError(err.message);
        setToast({ open: true, type: 'error', message: 'Une erreur est survenue lors du chargement des données du module. Veuillez réessayer.' });
      } finally {
        setLoading(false);
      }
    };
    fetchModule();
  }, [id]);

  if (loading) return <div className="text-gray-600">Chargement en cours...</div>;
  if (error) return <div className="text-red-600">Une erreur est survenue : {error}</div>;
  if (!module) return <div className="text-red-600">Aucun module trouvé avec cet identifiant.</div>;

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
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-700">Détails du Module</h2>
              <button
                onClick={() => navigate(`/edit-module/${id}`)}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Modifier
              </button>
            </div>

            <div className="bg-white shadow-md rounded-lg p-6">
              <dl className="grid grid-cols-2 gap-6">
                <div>
                  <dt className="text-sm font-medium text-gray-500">Intitulé</dt>
                  <dd className="mt-1 text-lg text-gray-900">{module.intitule}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Semestre</dt>
                  <dd className="mt-1 text-lg text-gray-900">{module.semestre}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Heures Totales</dt>
                  <dd className="mt-1 text-lg text-gray-900">{module.heuresTotales}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Heures Cours</dt>
                  <dd className="mt-1 text-lg text-gray-900">{module.heuresCours}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Heures TD</dt>
                  <dd className="mt-1 text-lg text-gray-900">{module.heuresTD}</dd>
                </div>
                <div>
                  <dt className="text-sm font-medium text-gray-500">Heures TP</dt>
                  <dd className="mt-1 text-lg text-gray-900">{module.heuresTP}</dd>
                </div>
          
                {module.avecSortie && (
                  <div>
                    <dt className="text-sm font-medium text-gray-500">Heures Sortie</dt>
                    <dd className="mt-1 text-lg text-gray-900">{module.NbrheurSortie}</dd>
                  </div>
                )}
              </dl>

              <div className="mt-6 flex justify-end">
                <button
                  onClick={() => navigate('/module')}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Retour
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
 
  );
};

export default ViewModule;