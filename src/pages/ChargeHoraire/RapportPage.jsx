import React, { useState } from "react";
import { FileDown, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const token = localStorage.getItem("access_token");

const RapportsPage = () => {
  const navigate = useNavigate();
  const [anneeUniversitaire, setAnneeUniversitaire] = useState("");

  const handleExportBilan = async () => {
    const res = await fetch(`http://localhost:8080/api/export/bilan-global`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
    });
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bilan_global.xlsx";
    a.click();
  };

  const handleExportAdmin = async () => {
    const res = await fetch(`http://localhost:8080/api/export/bilan-admin`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
    });
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bilan_admin.xlsx";
    a.click();
  };

  const rapports = [
    {
      id: "bilanGlobal",
      titre: "Bilan Global par Enseignant",
      description:
        "Exportez un rapport global détaillé des charges horaires par enseignant.",
      handler: handleExportBilan,
      annee: "2023-2024",
    },
    {
      id: "bilanAdmin",
      titre: "Bilan Administratif",
      description:
        "Rapport destiné à l'administration incluant les totaux par filière et cycle.",
      handler: handleExportAdmin,
      annee: "2022-2023",
    },
  ];

  const rapportsFiltres = anneeUniversitaire
    ? rapports.filter((r) => r.annee === anneeUniversitaire)
    : rapports;

  const anneesDisponibles = Array.from(new Set(rapports.map((r) => r.annee)));

  return (
    <div className="p-6 max-w-4xl mx-auto font-sans">
      <div className="flex items-center gap-4 mb-6">
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
          onClick={() => navigate("/charge-horaire")}
          aria-label="Retour"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold">Exporter les Rapports</h1>
      </div>

      {/* Barre de recherche */}
      <div className="mb-6 max-w-xs">
        <label
          htmlFor="anneeSelect"
          className="block mb-2 font-medium text-gray-700"
        >
          Filtrer par année universitaire
        </label>
        <select
          id="anneeSelect"
          value={anneeUniversitaire}
          onChange={(e) => setAnneeUniversitaire(e.target.value)}
          className="border border-gray-300 rounded px-3 py-2 w-full"
        >
          <option value="">-- Toutes les années --</option>
          {anneesDisponibles.map((annee) => (
            <option key={annee} value={annee}>
              {annee}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-6">
        {rapportsFiltres.length === 0 ? (
          <p className="text-gray-600">
            Aucun rapport trouvé pour cette année universitaire.
          </p>
        ) : (
          rapportsFiltres.map(({ id, titre, description, handler, annee }) => (
            <div
              key={id}
              className="bg-green-100 bg-opacity-50 rounded-xl p-6 shadow-md transition hover:shadow-lg"
            >
              <p className="text-sm text-green-700 mb-1 italic">
                Année universitaire : {annee}
              </p>

              <h2 className="text-xl font-semibold mb-3 text-green-900">{titre}</h2>
              <p className="text-green-800 mb-5">{description}</p>

              <button
                onClick={handler}
                className="bg-green-600 text-white px-5 py-2 rounded hover:bg-green-700 flex items-center gap-2"
              >
                <FileDown size={18} />
                Exporter Excel
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default RapportsPage;
