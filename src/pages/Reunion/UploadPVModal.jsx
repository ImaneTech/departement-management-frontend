import React, { useState } from 'react';
import { X, Upload } from 'lucide-react';
import Toast from "../../components/Toast";

const API_URL = process.env.REACT_APP_API_URL;

const UploadPVModal = ({ isOpen, onClose, meetingId, onUploadSuccess }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [uploading, setUploading] = useState(false);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");

  const token = localStorage.getItem("access_token");

  const handleFileChange = (e) => {
    if (e.target.files?.[0]) {
      setSelectedFile(e.target.files[0]);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      showErrorToast("Veuillez sélectionner un fichier à télécharger.");
      return;
    }

    setUploading(true);

    const formData = new FormData();
    formData.append("file", selectedFile);

    try {
      const response = await fetch(`${API_URL}/reunions/${meetingId}/upload-pv`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Erreur inconnue");
      }

      await response.json();
      showSuccessToast("Le procès-verbal a été téléchargé avec succès !");
      setSelectedFile(null);
      onUploadSuccess();
      onClose();

    } catch (error) {
      console.error("Erreur lors du téléchargement :", error);
      showErrorToast(`Erreur lors du téléchargement du procès-verbal : ${error.message}`);
    } finally {
      setUploading(false);
    }
  };

  const showSuccessToast = (message) => {
    setToastMessage(message);
    setToastType("success");
    setShowToast(true);
  };

  const showErrorToast = (message) => {
    setToastMessage(message);
    setToastType("error");
    setShowToast(true);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center z-50 bg-black bg-opacity-30">
      {showToast && (
        <Toast
          type={toastType}
          message={toastMessage}
          onClose={() => setShowToast(false)}
        />
      )}

      <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-sm max-h-[calc(100vh-128px)] overflow-y-auto">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">Télécharger le PV</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X className="w-6 h-6" />
          </button>
        </div>

        <input
          type="file"
          onChange={handleFileChange}
          className="block w-full text-sm text-gray-500
            file:mr-4 file:py-2 file:px-4
            file:rounded-full file:border-0
            file:text-sm file:font-semibold
            file:bg-blue-50 file:text-blue-700
            hover:file:bg-blue-100"
        />

        {selectedFile && (
          <p className="mt-2 text-sm text-gray-700">
            Fichier sélectionné : <strong>{selectedFile.name}</strong>
          </p>
        )}

        <div className="mt-6 flex justify-end">
          <button
            onClick={handleUpload}
            disabled={uploading || !selectedFile}
            className={`px-6 py-2 rounded-lg flex items-center gap-2 shadow-md transition-all duration-200 
              ${uploading || !selectedFile ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'} 
              text-white font-medium`}
          >
            {uploading ? (
              'Téléchargement...'
            ) : (
              <>
                <Upload size={20} />
                Télécharger
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default UploadPVModal;
