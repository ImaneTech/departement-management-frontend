import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, Calendar, Clock, MapPin, Users, FileText, X } from "lucide-react";
import Toast from "../../components/Toast";
import PopupMessage from "../../components/PopupMessage";

const DetailReunion = ({ id, onClose, isOpen }) => {
  const navigate = useNavigate();
  const [reunion, setReunion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  useEffect(() => {
    if (!isOpen || !id) return;

    const fetchReunion = async () => {
      try {
        const token = localStorage.getItem("access_token")
        const response = await fetch(`http://localhost:8080/api/reunions/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Erreur lors du chargement des détails");
        }

        const data = await response.json();
        setReunion(data);
      } catch (error) {
        setToastMessage("Erreur lors du chargement des détails de la réunion.");
        setToastType("error");
        setShowToast(true);
      } finally {
        setLoading(false);
      }
    };

    fetchReunion();
  }, [id, isOpen]);

  const handleClose = () => {
    setReunion(null);
    setLoading(true);
    onClose();
  };

  if (!isOpen) return null;

  if (loading) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50" style={{ top: '64px', bottom: '64px' }}>
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (!reunion) {
    return (
      <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50" style={{ top: '64px', bottom: '64px' }}>
        <div className="text-center">
          <p className="text-gray-600">Réunion non trouvée</p>
          <button
            onClick={handleClose}
            className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors duration-200"
          >
            Retour
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50" style={{ top: '64px', bottom: '64px' }}>
      {showToast && (
        <Toast
          type={toastType}
          message={toastMessage}
          onClose={() => setShowToast(false)}
        />
      )}
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-4xl max-h-[calc(100vh-128px)] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <h2 className="text-2xl font-bold text-gray-800">
                Détails de la Réunion
              </h2>
            </div>
            <button
              onClick={handleClose}
              className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-gray-100 transition-all duration-200"
            >
              <X className="w-6 h-6 text-gray-600" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Informations principales */}
            <div className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Sujet</label>
                  <p className="text-gray-800">{reunion.sujet}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Date</label>
                  <p className="text-gray-800">{reunion.date}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Heure</label>
                  <p className="text-gray-800">{reunion.heure}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Lieu</label>
                  <p className="text-gray-800">{reunion.lieu}</p>
                </div>
              </div>
            </div>

            {/* Description et participants */}
            <div className="space-y-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-500 mb-1">Description</label>
                  <p className="text-gray-800 whitespace-pre-wrap">{reunion.description}</p>
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-500 mb-1">Participants</label>
                <div className="space-y-2">
                  {reunion.enseignants?.map((enseignant) => (
                    <div key={enseignant.idEnseignent} className="text-gray-800">
                      Pr. {enseignant.nom} {enseignant.prenom}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-4 mt-8">
            <button
              onClick={() => {
                handleClose();
                navigate(`/PV/${reunion.id}`);
              }}
              className="px-6 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
            >
              Générer PV
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailReunion;
