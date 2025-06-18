import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import Toast from "../../components/Toast";

const API_URL = process.env.REACT_APP_API_URL;

const DetailReunion = ({ id, isOpen, onClose }) => {
  const [reunion, setReunion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("error");

  useEffect(() => {
    const fetchReunion = async () => {
      try {
        const token = localStorage.getItem("access_token");
        const response = await fetch(`${API_URL}/reunions/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) throw new Error("Erreur lors du chargement des données");
        const data = await response.json();
        setReunion(data);
      } catch (err) {
        setError(err.message);
        setToastMessage("Erreur lors du chargement des données de la réunion.");
        setToastType("error");
        setShowToast(true);
      } finally {
        setLoading(false);
      }
    };

    if (id) fetchReunion();
  }, [id]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-30">
      <div className="bg-white rounded-xl p-6 w-full max-w-xl max-h-[85vh] overflow-y-auto shadow-xl">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-gray-800">Détails de la Réunion</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        {showToast && (
          <Toast
            type={toastType}
            message={toastMessage}
            onClose={() => setShowToast(false)}
          />
        )}

        {loading ? (
          <p className="text-center text-sm text-gray-600">Chargement...</p>
        ) : error ? (
          <p className="text-center text-sm text-red-500">{error}</p>
        ) : reunion ? (
          <div className="space-y-4">
            {[
              { label: "Sujet", value: reunion.sujet },
              { label: "Date", value: reunion.date },
              { label: "Heure", value: reunion.heure },
              { label: "Lieu", value: reunion.lieu },
              {
                label: "Statut",
                value: reunion.etat === "terminee"
                  ? "Terminée"
                  : reunion.etat === "avenir"
                  ? "À venir"
                  : reunion.etat,
                isStatus: true,
              },
              ...(reunion.description ? [{
                label: "Description",
                value: reunion.description,
                isDescription: true,
              }] : []),
            ].map((item, index) => (
              <div
                key={index}
                className="flex flex-col sm:flex-row justify-between items-center bg-gray-100 border border-gray-200 rounded-lg px-4 py-2 shadow-sm"
              >
                <span className="text-gray-600 font-medium text-base sm:w-1/3 w-full text-center sm:text-left mb-1 sm:mb-0">{item.label}</span>
                {item.isStatus ? (
                  <div className="flex-1 flex justify-center">
                    <span className="inline-flex items-center justify-center min-w-[100px] px-4 py-1 rounded-full font-semibold text-green-800 bg-green-100">
                      {item.value}
                    </span>
                  </div>
                ) : item.isDescription ? (
                  <div className="flex-1 flex justify-center">
                    <p className="text-gray-800 text-sm whitespace-pre-wrap text-center">{item.value}</p>
                  </div>
                ) : (
                  <span className="text-gray-900 font-semibold text-base flex-1 text-center">{item.value}</span>
                )}
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center text-sm text-gray-500">Aucune information disponible</p>
        )}
      </div>
    </div>
  );
};

export default DetailReunion;
