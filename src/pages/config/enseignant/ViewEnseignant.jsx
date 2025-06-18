import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEnseignantById } from "../../../services/enseignantService";
import Toast from "../../../components/Toast";
import {
  FaArrowLeft,
  FaUser,
  FaUserCircle,
  FaEnvelope,
  FaPhone,
  FaBirthdayCake,
  FaMapMarkerAlt,
  FaVenusMars,
  FaCheckCircle,
  FaUserTie,
} from "react-icons/fa";

const ViewEnseignant = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [enseignant, setEnseignant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ open: false, type: "error", message: "" });

  useEffect(() => {
    const fetchEnseignant = async () => {
      try {
        const data = await getEnseignantById(id);
        setEnseignant(data);
      } catch (err) {
        setToast({
          open: true,
          type: "error",
          message: "Erreur de chargement des données de l'enseignant.",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchEnseignant();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <p className="text-gray-600 text-lg">Chargement en cours...</p>
    </div>
  );

  if (!enseignant) return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <p className="text-red-500 text-lg">Aucun enseignant trouvé.</p>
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

      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-8 border border-blue-100">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2">
            <FaUserCircle className="text-blue-600" />
            Fiche Enseignant
          </h2>
          <button
            onClick={() => navigate("/enseignant")}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
          >
            <FaArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2">
            <FaUserTie className="text-blue-600" />
            Fiche Enseignant
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <InfoCard icon={<FaUser />} label="Nom" value={enseignant.nom} />
          <InfoCard icon={<FaUser />} label="Prénom" value={enseignant.prenom} />
          <InfoCard icon={<FaEnvelope />} label="Email" value={enseignant.email} />
          <InfoCard icon={<FaPhone />} label="Téléphone" value={enseignant.telephone} />
          <InfoCard icon={<FaBirthdayCake />} label="Date de naissance" value={new Date(enseignant.dateNaissance).toLocaleDateString()} />
          <InfoCard icon={<FaMapMarkerAlt />} label="Adresse" value={enseignant.adresse} />
          <InfoCard icon={<FaVenusMars />} label="Sexe" value={enseignant.sexe} />
          <InfoCard icon={<FaCheckCircle />} label="Statut" value={enseignant.status} />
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
      <dd className="mt-1 text-base text-gray-800 font-medium">{value}</dd>
    </div>
  </div>
);

export default ViewEnseignant;
