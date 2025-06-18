import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

import { FaFileExcel, FaUpload } from 'react-icons/fa';
import * as XLSX from 'xlsx';
import Toast from '../../../components/Toast';
import PopupMessage from '../../../components/PopupMessage';

const API_URL = process.env.REACT_APP_API_URL;

const ImportEnseignants = () => {
  const navigate = useNavigate();
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile && (selectedFile.type === 'application/vnd.ms-excel' || 
        selectedFile.type === 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet')) {
      setFile(selectedFile);
    } else {
      setToast({ open: true, type: 'error', message: 'Veuillez sélectionner un fichier Excel valide (.xls ou .xlsx)' });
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
          const data = e.target.result;
          const workbook = XLSX.read(data, { type: 'array' });
          const sheetName = workbook.SheetNames[0];
          const worksheet = workbook.Sheets[sheetName];
          const jsonData = XLSX.utils.sheet_to_json(worksheet);

          const formattedData = jsonData.map(row => {
            let tel = row.telephone ? String(row.telephone) : '';
            
            // Si le téléphone ne commence pas par '0' et n'est pas vide, on ajoute un '0' devant
            if (tel && !tel.startsWith('0')) {
              tel = '0' + tel;
            }
          
            return {
              nom: row.nom || '',
              prenom: row.prenom || '',
              email: row.email || '',
              telephone: tel,
              dateNaissance: row.dateNaissance || new Date().toISOString().split('T')[0],
              adresse: row.adresse || '',
              sexe: row.sexe || '',
              status: row.status || 'Permanent'
            };
          });
          
          const response = await fetch(`${API_URL}/enseignant/import`, {
            method: 'POST',
            headers: {
              'Content-Type': 'application/json',
              'Authorization': `Bearer ${localStorage.getItem('access_token')}`
            },
          
            body: JSON.stringify(formattedData)
          });

          if (!response.ok) {
            throw new Error('Erreur lors de l\'import des données');
          }

          setPopup({ open: true, type: 'success', message: 'Enseignants importés avec succès' });
          setTimeout(() => {
            navigate('/enseignant');
          }, 2000);
        } catch (err) {
          setToast({ open: true, type: 'error', message: 'Erreur lors du traitement du fichier: ' + err.message });
        } finally {
          setLoading(false);
        }
      };

      reader.onerror = () => {
        setToast({ open: true, type: 'error', message: 'Erreur lors de la lecture du fichier' });
        setLoading(false);
      };

      reader.readAsArrayBuffer(file);
    } catch (err) {
      setToast({ open: true, type: 'error', message: 'Erreur lors de l\'import: ' + err.message });
      setLoading(false);
    }
  };

  const downloadTemplate = () => {
    const template = [
      {
        nom: 'Nom Enseignant',
        prenom: 'Prénom Enseignant',
        email: 'email@example.com',
        telephone: '0600000000',
        dateNaissance: new Date().toISOString().split('T')[0],
        adresse: 'Adresse complète',
        sexe: 'Homme',
        status: 'Permanent'
      }
    ];

    const ws = XLSX.utils.json_to_sheet(template);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, 'Template');
    XLSX.writeFile(wb, 'template_enseignants.xlsx');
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
            <h2 className="text-2xl font-bold text-gray-700">
              Importer Liste des Enseignants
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

              <div className="flex justify-end space-x-4">
                <button
                  type="button"
                  onClick={() => navigate('/enseignant')}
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
  );
};

export default ImportEnseignants;