import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getModuleById } from "../../../services/moduleService";
import Toast from "../../../components/Toast";
import PopupMessage from "../../../components/PopupMessage";
import {
  FaBook,
  FaClock,
  FaChalkboardTeacher,
  FaUserClock,
  FaLaptopCode,
  FaRunning,
  FaArrowLeft,
} from "react-icons/fa";

const ViewModule = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [module, setModule] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });

  useEffect(() => {
    const fetchModule = async () => {
      try {
        const data = await getModuleById(id);
        setModule(data);
      } catch (err) {
        setToast({
          open: true,
          type: 'error',
          message: "Erreur lors du chargement des données du module."
        });
      } finally {
        setLoading(false);
      }
    };
    fetchModule();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <p className="text-gray-600 text-lg">Chargement du module...</p>
    </div>
  );

  if (!module) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <p className="text-red-500 text-lg">Aucun module trouvé avec cet identifiant.</p>
    </div>
  );

  return (
    <div className="min-h-screen bg-blue-50">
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
            onClick={() => navigate("/module")}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
          >
            <FaArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2">
            <FaBook className="text-blue-600" />
            Détail du Module
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <InfoCard icon={<FaBook />} label="Intitulé" value={module.intitule} />
          <InfoCard icon={<FaBook />} label="Filière" value={module.filiere?.nom} />
          <InfoCard icon={<FaClock />} label="Semestre" value={module.semestre} />
          <InfoCard icon={<FaChalkboardTeacher />} label="Heures Cours" value={module.heuresCours} />
          <InfoCard icon={<FaUserClock />} label="Heures TD" value={module.heuresTD} />
          <InfoCard icon={<FaLaptopCode />} label="Heures TP" value={module.heuresTP} />
          <InfoCard icon={<FaClock />} label="Heures Totales" value={module.heuresTotales} />
          {module.avecSortie && (
            <InfoCard icon={<FaRunning />} label="Heures Sortie" value={module.NbrheurSortie} />
          )}
        </div>
      </div>
    </div>
  );
};

// ✅ Composant InfoCard avec fond bleu clair et ligne horizontale
const InfoCard = ({ icon, label, value }) => (
  <div className="bg-blue-50 p-4 rounded-md border border-blue-100 flex items-center gap-3 shadow-sm">
    <div className="text-blue-600 text-xl">
      {icon}
    </div>
    <div className="text-gray-800 text-base font-medium">
      <span className="text-blue-600 font-semibold">{label} :</span>{" "}
      {value || <span className="italic text-gray-400">Non renseigné</span>}
    </div>
  </div>
);

export default ViewModule;
