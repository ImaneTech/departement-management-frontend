import Header from "../../../layouts/Header";
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle } from "lucide-react";
import { FaPlus, FaFileUpload } from "react-icons/fa";
import ModuleTable from "../../../components/tables/ModuleTable";
import PopupMessage from "../../../components/PopupMessage";
import { getAllModules, deleteModule } from "../../../services/moduleService";
import Toast from '../../../components/Toast';

export default function ModuleList() {
  const navigate = useNavigate();
  const [modules, setModules] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filiereFilter, setFiliereFilter] = useState("");
  const [filteredModules, setFilteredModules] = useState([]);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });
  const [deletePopup, setDeletePopup] = useState({ open: false, id: null });

  useEffect(() => {
    async function fetchModules() {
      try {
        const data = await getAllModules();
        setModules(data);
        setFilteredModules(data);
      } catch (error) {
        console.error(error);
        setPopup({ open: true, type: 'error', message: "Une erreur est survenue lors du chargement des modules. Veuillez réessayer." });
      }
    }
    fetchModules();
  }, []);

  useEffect(() => {
    const filtered = modules.filter(
      (m) =>
        (m.intitule.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (m.semestre.toLowerCase().includes(searchTerm.toLowerCase())) &&
        (filiereFilter === "" || (m.filiere?.nom === filiereFilter)))
    );
    setFilteredModules(filtered);
  }, [searchTerm, filiereFilter, modules]);

  const handleDelete = (id) => {
    setDeletePopup({ open: true, id });
  };

  const confirmDelete = async () => {
    try {
      await deleteModule(deletePopup.id);
      setModules((prev) => prev.filter((m) => m.idModule !== deletePopup.id));
      setFilteredModules((prev) => prev.filter((m) => m.idModule !== deletePopup.id));
      setToast({ open: true, type: 'success', message: 'Le module a été supprimé avec succès.' });
    } catch (error) {
      console.error(error);
      setToast({ open: true, type: 'error', message: 'Une erreur est survenue lors de la suppression du module. Veuillez réessayer.' });
    } finally {
      setDeletePopup({ open: false, id: null });
    }
  };

  // Récupérer les filières uniques pour le filtre
  const filieres = [...new Set(modules.map(m => m.filiere?.nom).filter(Boolean))];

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
          message="Êtes-vous sûr de vouloir supprimer ce module ?"
          onClose={() => setDeletePopup({ open: false, id: null })}
          onOk={confirmDelete}
        />
      )}
      <main className="flex-1 p-6 bg-gray-50 min-w-0">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div className="flex gap-4 items-center">
            <input
              type="search"
              placeholder="Rechercher un module..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <select
              value={filiereFilter}
              onChange={(e) => setFiliereFilter(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">Toutes les filières</option>
              {filieres.map((filiere) => (
                <option key={filiere} value={filiere}>
                  {filiere}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => navigate("/import-modules")}
              className="px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium flex items-center gap-2"
            >
              <FaFileUpload /> Importer Liste
            </button>
            <button
              onClick={() => navigate("/add-module")}
              className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
            >
              <PlusCircle size={18} /> Ajouter un module
            </button>
          </div>
        </div>

        <ModuleTable
          modules={filteredModules}
          onView={(id) => navigate(`/module/${id}`)}
          onEdit={(id) => navigate(`/edit-module/${id}`)}
          onDelete={handleDelete}
        />
      </main>
    </div>
  );
}