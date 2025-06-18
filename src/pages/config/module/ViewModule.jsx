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
  FaEdit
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
    <div className="min-h-screen bg-blue-50 px-6 py-10">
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

      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-8 border border-blue-100">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2">
            <FaBook className="text-blue-600" />
           Dètail du  Module
          </h2>
          <div className="flex gap-3">
            {/* <button
              onClick={() => navigate(`/edit-module/${id}`)}
              className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-lg transition"
            >
              <FaEdit /> Modifier
            </button> */}
            <button
              onClick={() => navigate('/module')}
              className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 hover:bg-gray-200 rounded-lg transition"
            >
              <FaArrowLeft /> Retour
            </button>
          </div>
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

const InfoCard = ({ icon, label, value }) => (
  <div className="bg-blue-50 p-4 rounded-md border border-blue-100 flex items-start gap-4">
    <div className="text-blue-600 mt-1 text-lg">
      {icon}
    </div>
    <div>
      <dt className="text-sm font-medium text-blue-500">{label}</dt>
      <dd className="mt-1 text-base text-gray-800 font-medium">
        {value || <span className="italic text-gray-400">Non renseigné</span>}
      </dd>
    </div>
  </div>
);

export default ViewModule;
