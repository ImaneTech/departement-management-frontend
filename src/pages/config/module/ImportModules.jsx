import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { FaFileExcel, FaUpload } from 'react-icons/fa';
import * as XLSX from 'xlsx';

import Toast from '../../../components/Toast';
import PopupMessage from '../../../components/PopupMessage';

const API_URL = process.env.REACT_APP_API_URL;

const ImportModules = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      if (
        selectedFile.type ===
          'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' ||
        selectedFile.type === 'application/vnd.ms-excel'
      ) {
        setFile(selectedFile);
      } else {
        setToast({
          open: true,
          type: 'error',
          message: 'Veuillez sélectionner un fichier Excel valide',
        });
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setToast({ open: true, type: 'error', message: 'Veuillez sélectionner un fichier' });
      return;
    }

    setLoading(true);
    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const data = new Uint8Array(e.target.result);
          const workbook = XLSX.read(data, { type: 'array' });
          const worksheet = workbook.Sheets[workbook.SheetNames[0]];
          const jsonData = XLSX.utils.sheet_to_json(worksheet);

          const formattedData = jsonData.map((row) => {
            const avecSortie = ['oui', 'yes', '1', 'true'].includes(
              (row.avecSortie || '').toString().trim().toLowerCase()
            );

            // Recherche robuste de la clé nbrHeurSortie dans le fichier Excel
            let nbrHeurSortie = 0;
            const possibleKeys = [
              'NbrheurSortie',
              'NbrHeuresSortie',
              'nbrHeurSortie',
              'nbrHeuresSortie',
            ];
            for (const key of possibleKeys) {
              if (row[key] !== undefined && row[key] !== null && row[key] !== '') {
                nbrHeurSortie = parseInt(row[key]) || 0;
                break;
              }
            }

            if (!avecSortie) nbrHeurSortie = 0;

            return {
              intitule: row.intitule || '',
              semestre: row.semestre || '',
              heuresTotales: parseInt(row.NbrHeuresTotal) || 0,
              heuresCours: parseInt(row.NbrHeuresCours) || 0,
              heuresTD: parseInt(row.NbrHeuresTD) || 0,
              heuresTP: parseInt(row.NbrHeuresTP) || 0,
              avecSortie,
              nbrHeurSortie,
              filiere: {
                nom: row.filiere || '',
              },
            };
          });

          console.log('Données formatées avant envoi :', formattedData);

          const validData = formattedData.filter(
            (module) => module.intitule && module.filiere.nom
          );

          if (validData.length !== formattedData.length) {
            setToast({
              open: true,
              type: 'warning',
              message: `${formattedData.length - validData.length} modules ignorés car incomplets`,
            });
          }

          const response = await fetch(`${API_URL}/modules/import`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              Authorization: `Bearer ${localStorage.getItem('access_token')}`,
            },
            body: JSON.stringify(validData),
          });

          const responseData = await response.json();

          if (!response.ok) {
            throw new Error(responseData.message || "Erreur lors de l'importation");
          }

          setPopup({
            open: true,
            type: 'success',
            message: `${validData.length} modules importés avec succès`,
          });

          setTimeout(() => navigate('/module'), 2000);
        } catch (err) {
          setToast({
            open: true,
            type: 'error',
            message: err.message || 'Erreur lors de la lecture du fichier',
          });
        } finally {
          setLoading(false);
        }
      };
      reader.readAsArrayBuffer(file);
    } catch (err) {
      setToast({
        open: true,
        type: 'error',
        message: err.message || "Erreur lors de l'importation",
      });
      setLoading(false);
    }
  };

  const downloadTemplate = () => {
    const template = [
      {
        intitule: 'Exemple de module',
        filiere: 'Nom de la filière (ex: Informatique)',
        semestre: '1',
        NbrHeuresTotal: '60',
        NbrHeuresCours: '20',
        NbrHeuresTD: '20',
        NbrHeuresTP: '20',
        avecSortie: 'Oui',
        NbrHeuresSortie: '20',
      },
    ];

    const ws = XLSX.utils.json_to_sheet(template);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template');
    XLSX.writeFile(wb, 'template_import_modules.xlsx');
  };

  return (
    <div className="min-h-screen flex">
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
      <main className="flex-1 p-10 bg-gray-50">
        <div className="max-w-2xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-700">Importer Liste des Modules</h2>
            <button
              onClick={downloadTemplate}
              className="text-blue-600 hover:text-blue-800 flex items-center gap-2"
            >
              <FaFileExcel /> Télécharger Template
            </button>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center">
                <input
                  type="file"
                  id="file-upload"
                  accept=".xls,.xlsx"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <label htmlFor="file-upload" className="cursor-pointer flex flex-col items-center">
                  <FaFileExcel className="text-4xl text-green-600 mb-2" />
                  <span className="text-gray-600">
                    {file ? file.name : 'Cliquez pour sélectionner un fichier Excel'}
                  </span>
                  <span className="text-sm text-gray-500 mt-1">(.xls ou .xlsx)</span>
                </label>
              </div>

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => navigate('/module')}
                  className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                >
                  Annuler
                </button>
                <button
                  type="submit"
                  disabled={!file || loading}
                  className={`px-6 py-2 rounded-lg text-white flex items-center gap-2 ${
                    !file || loading ? 'bg-gray-400' : 'bg-green-600 hover:bg-green-700'
                  }`}
                >
                  <FaUpload />
                  {loading ? 'Import en cours...' : 'Importer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
};

export default ImportModules;
