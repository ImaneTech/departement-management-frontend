import React, { useState } from "react";
import { FileText, AlertCircle, HelpCircle } from 'lucide-react';

import Toast from '../../components/Toast';
import PopupMessage from '../../components/PopupMessage';

const API_URL = process.env.REACT_APP_API_URL;

export default function MultiUpload() {
  const [file, setFile] = useState(null);
  const [section, setSection] = useState("filiere");
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });

  const token = localStorage.getItem("access_token");

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSectionChange = (e) => {
    setSection(e.target.value);
  };

  const getFormatHelpText = () => {
    switch (section) {
      case 'filiere':
        return (
          <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
            <h3 className="font-semibold text-blue-800 mb-2 flex items-center">
              <AlertCircle className="mr-2" size={18} />
              Format requis pour la filière:
            </h3>
            <ul className="list-disc pl-5 text-sm text-blue-700 space-y-1">
              <li>Nom (texte)</li>
              <li>Cycle (texte : "Licence" ou "Master")</li>
              <li>Nombre de semestres (nombre entier)</li>
              <li>Capacité (nombre entier)</li>
              <li>Date de création (date : AAAA-MM-JJ)</li>
            </ul>
          </div>
        );
      // Add cases for 'module' and 'enseignant'
      default:
        return null;
    }
  };

  const getFileFormatHelp = () => (
    <div className="mt-2 text-sm text-gray-500">
      <p className="font-medium mb-1">Format requis:</p>
      <ul className="list-disc pl-5">
        <li>Utilisez le modèle Excel fourni</li>
        <li>Ne modifiez pas l'ordre des colonnes</li>
        <li>Respectez les types de données:
          <ul className="list-disc pl-5 mt-1">
            <li>Texte pour les champs texte</li>
            <li>Nombres pour les champs numériques</li>
            <li>Format AAAA-MM-JJ pour les dates</li>
          </ul>
        </li>
      </ul>
    </div>
  );

  const uploadFile = async () => {
    if (!file) {
      setToast({ open: true, type: 'error', message: "Veuillez sélectionner un fichier" });
      return;
    }

    // Validate file extension
    const fileExtension = file.name.split('.').pop().toLowerCase();
    if (!['xlsx', 'xls'].includes(fileExtension)) {
      setToast({ open: true, type: 'error', message: "Format de fichier non supporté. Utilisez .xlsx ou .xls" });
      return;
    }

    setLoading(true);
    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(`${API_URL}/upload/${section}`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      const data = await response.text();

      if (response.ok) {
        setPopup({ open: true, type: 'success', message: `${section} importé avec succès!` });
        setFile(null);
        document.getElementById("file-upload").value = "";
        return;
      }

      let errorMessage;
      // Handle specific error cases
      if (data.includes("Failed to upload filiere")) {
        errorMessage = "Échec de l'importation. Veuillez vérifier que :\n" +
          "1. Le fichier Excel respecte le format attendu\n" +
          "2. Les colonnes sont dans le bon ordre\n" +
          "3. Les données sont du bon type (texte/nombre/date)\n" +
          "4. Aucune colonne obligatoire n'est vide";
      } else if (data.includes("Cannot get a STRING value from a NUMERIC cell")) {
        errorMessage = "Format incorrect : Veuillez vérifier que :\n" +
          "- Les colonnes numériques (Nombre de semestres, Capacité) contiennent uniquement des nombres\n" +
          "- Les colonnes texte (Nom, Cycle) contiennent du texte\n" +
          "- La date de création est au format date (AAAA-MM-JJ)";
      } else if (response.status === 500) {
        errorMessage = "Une erreur s'est produite lors de l'importation.\n" +
          "Veuillez télécharger le modèle Excel et vérifier que votre fichier correspond au format attendu.";
      } else {
        errorMessage = data || "Une erreur est survenue lors de l'importation du fichier. Veuillez réessayer.";
      }

      setToast({ open: true, type: 'error', message: errorMessage });
      console.error("Upload error details:", {
        status: response.status,
        data,
        section,
        fileName: file.name
      });

    } catch (err) {
      console.error("Upload error:", err);
      setToast({ open: true, type: 'error', message: "Erreur de connexion au serveur. Vérifiez votre connexion et réessayez." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="flex-1 p-10">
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
        <div className="max-w-2xl mx-auto bg-white p-8 rounded-lg shadow-md">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">
            Importer des données Excel
          </h2>

          {getFormatHelpText()}

          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Sélectionner la section
              </label>
              <select
                value={section}
                onChange={handleSectionChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              >
                <option value="filiere">Filière</option>
                <option value="module">Module</option>
                <option value="enseignant">Enseignant</option>
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Choisir un fichier Excel
              </label>
              <input
                id="file-upload"
                type="file"
                accept=".xlsx,.xls"
                onChange={handleFileChange}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div className="flex justify-between items-center">
              <button
                onClick={() => window.open(`/templates/${section}-template.xlsx`)}
                className="text-sm text-blue-600 hover:text-blue-800 flex items-center"
              >
                <FileText className="mr-1" size={16} />
                Télécharger le modèle Excel
              </button>
              <button
                type="button"
                onClick={() => window.open('/guide-import.pdf')}
                className="text-sm text-gray-600 hover:text-gray-800 flex items-center"
              >
                <HelpCircle className="mr-1" size={16} />
                Guide d'importation
              </button>
            </div>

            {getFileFormatHelp()}

            <button
              onClick={uploadFile}
              disabled={loading}
              className={`w-full px-6 py-3 text-white font-medium rounded-lg transition-colors ${
                loading
                  ? "bg-gray-400 cursor-not-allowed"
                  : "bg-blue-600 hover:bg-blue-700"
              }`}
            >
              {loading ? "Importation en cours..." : "Importer"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
