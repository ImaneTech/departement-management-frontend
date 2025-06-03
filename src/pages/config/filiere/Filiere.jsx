import React, { useEffect, useState } from "react";
import Header from "../../../layouts/Header";
import Sidebar from "../../../layouts/Sidebar";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaFileUpload, FaEdit, FaTrash, FaEye } from "react-icons/fa"; 

import { Eye, Pencil, Trash } from "lucide-react";
import { getAllFilieres, deleteFiliere } from "../../../services/filiereService";
import FiliereTable from "../../../components/tables/FiliereTable";
import Toast from '../../../components/Toast';
import PopupMessage from '../../../components/PopupMessage';

export default function FiliereList() {
  const navigate = useNavigate();
  const [filieres, setFilieres] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredFilieres, setFilteredFilieres] = useState([]);
  const [file, setFile] = useState(null);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });
  const [deletePopup, setDeletePopup] = useState({ open: false, id: null });

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getAllFilieres();
        setFilieres(data);
        setFilteredFilieres(data);
      } catch (error) {
        setToast({ open: true, type: 'error', message: "Erreur lors du chargement des filières" });
      }
    }
    fetchData();
  }, []);

  useEffect(() => {
    const filtered = filieres.filter((f) =>
      f.nom.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredFilieres(filtered);
  }, [searchTerm, filieres]);

  const handleDelete = (id) => {
    setDeletePopup({ open: true, id });
  };

  const confirmDelete = async () => {
    try {
      await deleteFiliere(deletePopup.id);
      setFilieres((prev) => prev.filter((f) => f.id !== deletePopup.id));
      setFilteredFilieres((prev) => prev.filter((f) => f.id !== deletePopup.id));
      setPopup({ open: true, type: 'success', message: "Filière supprimée avec succès" });
    } catch (error) {
      console.error("Erreur de suppression:", error);
      let errorMessage = "Erreur lors de la suppression de la filière";
      
      if (error.message.includes("non trouvée")) {
        errorMessage = "La filière n'existe plus";
      } else if (error.message.includes("droits")) {
        errorMessage = "Vous n'avez pas les droits pour supprimer cette filière";
      } else if (error.message.includes("utilisée")) {
        errorMessage = "Cette filière ne peut pas être supprimée car elle est utilisée par d'autres éléments";
      }
      
      setToast({ open: true, type: 'error', message: errorMessage });
    } finally {
      setDeletePopup({ open: false, id: null });
    }
  };

  const handleEdit = (id) => {
    navigate(`/edit-filiere/${id}`);
  };

  const handleView = (id) => {
    navigate(`/filiere/${id}`);
  };

  // const handleFileChange = (e) => setFile(e.target.files[0]);
  // const handleFileImport = () => {
  //   if (!file) return alert("Sélectionnez un fichier.");
  //   alert(`Import de : ${file.name} (fonction à implémenter)`);
  // };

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
          message="Êtes-vous sûr de vouloir supprimer cette filière ?"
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
            placeholder="Rechercher une filière..."
            className="md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg"
          />
          <div className="flex gap-3">
            <button
              onClick={() => navigate("/import-filieres")}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center gap-2"
            >
              <FaFileUpload /> Importer Liste
            </button>
            <button
              onClick={() => navigate("/add-filiere")}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
            >
              <FaPlus /> Ajouter une filière
            </button>
          </div>
        </div>

        <div className="overflow-x-auto border border-gray-200 rounded-lg">
          <FiliereTable
            filieres={filteredFilieres}
            onView={(id) => handleView(id)}
            onEdit={(id) => handleEdit(id)}
            onDelete={handleDelete}
          />
        </div>
      </main>
    </div>
  );
}
