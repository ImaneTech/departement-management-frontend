import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../../../layouts/Header";
import Sidebar from "../../../layouts/Sidebar";
import { getFiliereById } from "../../../services/filiereService";
import {
  Box,
  Card,
  CardContent,
  Typography,
  Grid,
  Button,
  CircularProgress,
  Alert,
} from "@mui/material";

const InfoRow = ({ label, value }) => (
  <div>
    <dt className="text-sm font-medium text-gray-500">{label}</dt>
    <dd className="mt-1 text-lg text-gray-900">
      {value || <span className="italic text-gray-400">Non renseigné</span>}
    </dd>
  </div>
);

const ViewFiliere = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [filiere, setFiliere] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchFiliere = async () => {
      try {
        const data = await getFiliereById(id);
        setFiliere(data);
      } catch (err) {
        setError(err.message || "Une erreur est survenue");
      } finally {
        setLoading(false);
      }
    };
    fetchFiliere();
  }, [id]);

  // if (loading) {
  //   return (
  //     <div className="flex items-center justify-center h-screen">
  //       <div className="text-gray-500 text-lg">Chargement...</div>
  //     </div>
  //   );
  // }

  if (error) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-red-500 text-lg">Erreur : {error}</div>
      </div>
    );
  }

  if (!filiere) {
    return (
      <div className="flex items-center justify-center h-screen">
        <div className="text-gray-500 text-lg">Filière non trouvée.</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-8">
          <div className="max-w-4xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h1 className="text-3xl font-bold text-gray-800">Détails de la Filière</h1>
           
            </div>

            <div className="bg-white shadow rounded-xl p-8">
              <dl className="grid grid-cols-2 gap-6">
                <InfoRow label="Nom" value={filiere.nom} />
                <InfoRow label="Code" value={filiere.code} />
                <InfoRow label="Cycle" value={filiere.cycle} />
                <InfoRow label="Capacité" value={filiere.capacite} />
                <InfoRow label="Niveau d’admission" value={filiere.niveauAdmission} />
                <InfoRow label="Responsable" value={filiere.responsable} />
                <InfoRow
                  label="Date de création"
                  value={filiere.dateCreation && new Date(filiere.dateCreation).toLocaleDateString()}
                />
                <InfoRow label="État" value={filiere.etat ? "Active" : "Inactive"} />
                <InfoRow label="Nombre de semestres" value={filiere.nombreSemestre} />
                <InfoRow label="Description" value={filiere.description} />
              </dl>

              <div className="mt-8 flex justify-end">
            
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
};

export default ViewFiliere;
