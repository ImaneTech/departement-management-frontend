import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from "../../../layouts/Header";
import Sidebar from "../../../layouts/Sidebar";
import { FaFileExcel, FaUpload } from 'react-icons/fa';
import * as XLSX from 'xlsx';

const ImportModules = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && (selectedFile.type === 'application/vnd.ms-excel' || 
        selectedFile.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')) {
      setFile(selectedFile);
      setError(null);
    } else {
      setFile(null);
      setError('Veuillez sélectionner un fichier Excel valide (.xls ou .xlsx)');
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!file) {
      setError('Veuillez sélectionner un fichier');
      return;
    }

    setLoading(true);
    try {
      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          const data = e.target.result;
          const workbook = XLSX.read(data, { type: 'array' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet);

          const formattedData = jsonData.map(row => ({
            intitule: row.intitule || '',
            semestre: row.semestre || '',
            heuresTotales: parseInt(row.heuresTotales) || 0,
            heuresCours: parseInt(row.heuresCours) || 0,
            heuresTD: parseInt(row.heuresTD) || 0,
            heuresTP: parseInt(row.heuresTP) || 0,
            avecSortie: row.avecSortie === 'true',
            Nbr_heur_SORTIE: parseInt(row.Nbr_heur_SORTIE) || 0
          }));

          const response = await fetch('http://localhost:8080/api/modules/import', {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${localStorage.getItem('access_token')}`
            },
            credentials: 'include',
            body: JSON.stringify(formattedData)
          });

          if (!response.ok) {
            throw new Error('Erreur lors de l\'import des données');
          }

          alert('Import réussi !');
          navigate('/modules');
        } catch (err) {
          setError('Erreur lors du traitement du fichier: ' + err.message);
        } finally {
          setLoading(false);
        }
      };

      reader.onerror = () => {
        setError('Erreur lors de la lecture du fichier');
        setLoading(false);
      };

      reader.readAsArrayBuffer(file);
    } catch (err) {
      setError('Erreur lors de l\'import: ' + err.message);
      setLoading(false);
    }
  };

  const downloadTemplate = () => {
    const template = [
      {
        intitule: 'Nom du Module',
        semestre: 'S1',
        heuresTotales: 45,
        heuresCours: 15,
        heuresTD: 15,
        heuresTP: 15,
        avecSortie: 'false',
        Nbr_heur_SORTIE: 0
      }
    ];

    const ws = XLSX.utils.json_to_sheet(template);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template');
    XLSX.writeFile(wb, 'template_modules.xlsx');
  };

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 p-10 bg-gray-50">
          <div className="max-w-2xl mx-auto">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-gray-700">
                Importer Liste des Modules
              </h2>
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
                  <label
                    htmlFor="file-upload"
                    className="cursor-pointer flex flex-col items-center"
                  >
                    <FaFileExcel className="text-4xl text-green-600 mb-2" />
                    <span className="text-gray-600">
                      {file ? file.name : 'Cliquez pour sélectionner un fichier Excel'}
                    </span>
                    <span className="text-sm text-gray-500 mt-1">
                      (.xls ou .xlsx)
                    </span>
                  </label>
                </div>

                {error && (
                  <div className="text-red-600 text-sm">{error}</div>
                )}

                <div className="flex justify-end space-x-4">
                  <button
                    type="button"
                    onClick={() => navigate('/modules')}
                    className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
                  >
                    Annuler
                  </button>
                  <button
                    type="submit"
                    disabled={!file || loading}
                    className={`px-6 py-2 rounded-lg text-white flex items-center gap-2
                      ${!file || loading ? 'bg-gray-400' : 'bg-green-600 hover:bg-green-700'}`}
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
    </div>
  );
};

export default ImportModules;