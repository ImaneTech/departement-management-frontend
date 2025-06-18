import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getFiliereById } from "../../../services/filiereService";
import Toast from "../../../components/Toast";

import {
  FaArrowLeft,
  FaBook,
  FaGraduationCap,
  FaUsers,
  FaLevelUpAlt,
  FaUserTie,
  FaCalendarAlt,
  FaCheckCircle,
  FaListAlt,
  FaInfoCircle,
} from "react-icons/fa";

const ViewFiliere = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [filiere, setFiliere] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ open: false, type: "error", message: "" });

  useEffect(() => {
    const fetchFiliere = async () => {
      try {
        const data = await getFiliereById(id);
        setFiliere(data);
      } catch (err) {
        setToast({
          open: true,
          type: "error",
          message: "Erreur lors du chargement des données de la filière.",
        });
      } finally {
        setLoading(false);
      }
    };
    fetchFiliere();
  }, [id]);

  if (loading)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-gray-600 text-lg">Chargement en cours...</p>
      </div>
    );

  if (!filiere)
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <p className="text-red-500 text-lg">Filière non trouvée.</p>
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

      <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-8 border border-blue-100">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-2xl font-semibold text-blue-700 flex items-center gap-2">
            <FaBook className="text-blue-600" />
            Dètail du Filière
          </h2>
          <button
            onClick={() => navigate("/filiere")}
            className="flex items-center gap-2 px-4 py-2 bg-blue-100 text-blue-700 hover:bg-blue-200 rounded-lg transition"
          >
            <FaArrowLeft />
            Retour
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          <InfoCard icon={<FaBook />} label="Intitulé" value={filiere.nom} />
          <InfoCard icon={<FaGraduationCap />} label="Cycle" value={filiere.cycle} />
          <InfoCard icon={<FaUsers />} label="Capacité" value={filiere.capacite} />
          <InfoCard icon={<FaLevelUpAlt />} label="Niveau d’admission" value={filiere.niveauAdmission} />
          <InfoCard icon={<FaUserTie />} label="Responsable" value={filiere.responsable} />
          <InfoCard icon={<FaCalendarAlt />} label="Date de création" value={filiere.dateCreation && new Date(filiere.dateCreation).toLocaleDateString()} />
          <InfoCard icon={<FaCheckCircle />} label="État" value={filiere.etat ? "Active" : "Inactive"} />
          <InfoCard icon={<FaListAlt />} label="Nombre de semestres" value={filiere.nombreSemestre} />
          {/* <InfoCard icon={<FaInfoCircle />} label="Description" value={filiere.description} /> */}
        </div>
      </div>
    </div>
  );
};

// Sous-composant InfoCard pour simplifier
const InfoCard = ({ icon, label, value }) => (
  <div className="bg-blue-50 p-4 rounded-md border border-blue-100 flex items-start gap-4">
    <div className="text-blue-600 mt-1 text-lg">{icon}</div>
    <div>
      <dt className="text-sm font-medium text-blue-500">{label}</dt>
      <dd className="mt-1 text-base text-gray-800 font-medium">
        {value || <span className="italic text-gray-400">Non renseigné</span>}
      </dd>
    </div>
  </div>
);

export default ViewFiliere;
