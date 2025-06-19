import React, { useState, useEffect } from "react";
import {
  CalendarDays,
  Clock,
  MapPin,
  StickyNote,
  NotebookText,
  X,
  Info,
} from "lucide-react";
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

  const getStatusStyle = (etat) => {
    if (etat === "avenir") return "bg-red-100 text-red-700 border border-red-200";
    if (etat === "terminee") return "bg-green-100 text-green-700 border border-green-200";
    return "bg-gray-100 text-gray-700 border border-gray-200";
  };

  const formatStatus = (etat) => {
    switch (etat) {
      case "terminee":
        return "Terminée";
      case "avenir":
        return "À venir";
      default:
        return etat.charAt(0).toUpperCase() + etat.slice(1);
    }
  };

  const InfoCard = ({ icon: Icon, label, value }) => (
    <div className="flex items-center gap-4 bg-gray-50 border border-gray-200 px-5 py-3 rounded-xl shadow-sm hover:shadow-md transition">
      <Icon className="w-5 h-5 text-blue-600" />
      <span className="text-sm text-gray-700 font-medium">
        {label} : <span className="text-gray-900 font-semibold">{value || "—"}</span>
      </span>
    </div>
  );

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-40">
      <div className="bg-white rounded-2xl p-6 w-full max-w-2xl max-h-[85vh] overflow-y-auto shadow-2xl border border-gray-200">
        {/* Header */}
        <div className="flex justify-between items-center mb-4 border-b pb-3">
          <h2 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <NotebookText className="w-6 h-6 text-blue-600" />
            Détails de la Réunion
          </h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 transition">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Statut */}
        {reunion && (
          <div className={`mb-6 rounded-full text-center w-fit px-5 py-1 text-sm font-semibold ${getStatusStyle(reunion.etat)}`}>
            <Info className="inline-block w-4 h-4 mr-1 -mt-1" />
            Statut : {formatStatus(reunion.etat)}
          </div>
        )}

        {/* Toast */}
        {showToast && (
          <Toast
            type={toastType}
            message={toastMessage}
            onClose={() => setShowToast(false)}
          />
        )}

        {/* Contenu */}
        {loading ? (
          <p className="text-center text-sm text-gray-600">Chargement...</p>
        ) : error ? (
          <p className="text-center text-sm text-red-500">{error}</p>
        ) : reunion ? (
          <div className="flex flex-col gap-4">
            <InfoCard icon={NotebookText} label="Sujet" value={reunion.sujet} />
            <InfoCard icon={CalendarDays} label="Date" value={reunion.date} />
            <InfoCard icon={Clock} label="Heure" value={reunion.heure} />
            <InfoCard icon={MapPin} label="Lieu" value={reunion.lieu} />
            <InfoCard icon={StickyNote} label="Description" value={reunion.description} />
          </div>
        ) : (
          <p className="text-center text-sm text-gray-500">Aucune information disponible</p>
        )}
      </div>
    </div>
  );
};

export default DetailReunion;
