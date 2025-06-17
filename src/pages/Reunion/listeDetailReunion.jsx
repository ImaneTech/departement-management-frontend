import { X } from "lucide-react";
import Toast from "../../components/Toast";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

const API_URL = process.env.REACT_APP_API_URL;

const DetailReunion = ({ id, onClose, isOpen }) => {
  const navigate = useNavigate();
  const [reunion, setReunion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("");

  useEffect(() => {
    const fetchReunion = async () => {
      try {
        setLoading(true);
        const token = localStorage.getItem("access_token");
        
        if (!token) {
          throw new Error("Non authentifié. Veuillez vous connecter.");
        }

        const response = await fetch(`${API_URL}/reunions/${id}`, {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        });

        if (response.status === 401) {
          localStorage.removeItem("access_token");
          navigate("/login");
          throw new Error("Session expirée. Veuillez vous reconnecter.");
        }

        if (!response.ok) {
          throw new Error("Erreur lors du chargement des détails");
        }

        const data = await response.json();
        setReunion(data);
        setError(null);
      } catch (error) {
        console.error('Erreur lors de la récupération de la réunion:', error);
        setError(error.message);
        setToastMessage(error.message);
        setToastType("error");
        setShowToast(true);
      } finally {
        setLoading(false);
      }
    };

    if (isOpen && id) {
      fetchReunion();
    }
  }, [id, isOpen, navigate]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-semibold text-gray-800">Détails de la Réunion</h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-700"
          >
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
          <div className="flex justify-center items-center py-8">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-500"></div>
          </div>
        ) : error ? (
          <div className="text-red-500 text-center py-4">
            {error}
          </div>
        ) : reunion ? (
          <div className="space-y-4">
            <div>
              <h3 className="font-medium text-gray-700">Sujet</h3>
              <p className="text-gray-900">{reunion.sujet}</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-700">Date</h3>
              <p className="text-gray-900">{reunion.date}</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-700">Heure</h3>
              <p className="text-gray-900">{reunion.heure}</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-700">Lieu</h3>
              <p className="text-gray-900">{reunion.lieu}</p>
            </div>
            <div>
              <h3 className="font-medium text-gray-700">Statut</h3>
              <p className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${
                reunion.etat === "terminee" 
                  ? "bg-green-100 text-green-800"
                  : reunion.etat === "avenir"
                  ? "bg-red-100 text-red-800"
                  : "bg-blue-100 text-blue-800"
              }`}>
                {reunion.etat === "terminee" ? "Terminée" : reunion.etat === "avenir" ? "À venir" : reunion.etat}
              </p>
            </div>
            {reunion.description && (
              <div>
                <h3 className="font-medium text-gray-700">Description</h3>
                <p className="text-gray-900 whitespace-pre-wrap">{reunion.description}</p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-gray-500 text-center py-4">
            Aucune information disponible
          </div>
        )}
      </div>
    </div>
  );
};

export default DetailReunion;
