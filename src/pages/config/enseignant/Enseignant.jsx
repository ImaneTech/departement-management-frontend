import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle, Search, Calendar, Filter, ArrowLeft } from "lucide-react";

import { FaPlus, FaFileUpload } from "react-icons/fa";
import { getAllEnseignants, deleteEnseignant } from "../../../services/enseignantService";
import EnseignantTable from "../../../components/tables/EnseignantTable";
import Toast from '../../../components/Toast';
import PopupMessage from '../../../components/PopupMessage';

export default function EnseignantList() {
  const navigate = useNavigate();
  const [enseignants, setEnseignants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredEnseignants, setFilteredEnseignants] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });
  const [deletePopup, setDeletePopup] = useState({ open: false, id: null });

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getAllEnseignants();
        setEnseignants(data);
        setFilteredEnseignants(data);
      } catch (error) {
        console.error("Erreur de chargement :", error);
        setToast({ open: true, type: 'error', message: 'Erreur lors du chargement des enseignants' });
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    const filtered = enseignants.filter((e) =>
      e.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
      e.prenom.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredEnseignants(filtered);
  }, [searchTerm, enseignants]);

  const handleDelete = (id) => {
    setDeletePopup({ open: true, id });
  };

  const confirmDelete = async () => {
    try {
      await deleteEnseignant(deletePopup.id);
      setEnseignants(prev => prev.filter(e => e.idEnseignent !== deletePopup.id));
      setFilteredEnseignants(prev => prev.filter(e => e.idEnseignent !== deletePopup.id));
      setPopup({ open: true, type: 'success', message: 'Enseignant supprimé avec succès' });
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
      setToast({ open: true, type: 'error', message: 'Erreur lors de la suppression de l\'enseignant' });
    } finally {
      setDeletePopup({ open: false, id: null });
    }
  };

  const handleFileChange = (e) => setFile(e.target.files[0]);
  
  
  const handleFileImport = () => {
    if (!file) return alert("Sélectionnez un fichier.");
    alert(`Import de : ${file.name} (fonction à implémenter)`);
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
      {deletePopup.open && (
        <PopupMessage
          type="warning"
          message="Êtes-vous sûr de vouloir supprimer cet enseignant ?"
          onClose={() => setDeletePopup({ open: false, id: null })}
          onOk={confirmDelete}
        />
      )}
      <main className="flex-1 p-10 bg-gray-50">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <input
            type="search"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Rechercher un enseignant..."
            className="md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg"
          />
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/import-enseignants")}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center gap-2"
            >
              <FaFileUpload /> Importer Liste
            </button>
            <button
              onClick={() => navigate("/add-enseignant")}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
            >
                 <PlusCircle size={18} />Ajouter un Enseignant
            </button>
          </div>
        </div>

        <div className="overflow-x-auto border border-gray-200 rounded-lg">
          <EnseignantTable
            enseignants={filteredEnseignants}
            onView={(id) => navigate(`/enseignant/${id}`)}
            onEdit={(id) => navigate(`/edit-enseignant/${id}`)}
            onDelete={handleDelete}
          />
        </div>
      </main>
    </div>
  );
}
