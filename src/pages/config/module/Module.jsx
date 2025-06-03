import Header from "../../../layouts/Header";
import React, { useState, useEffect } from "react";
import Sidebar from "../../../layouts/Sidebar";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaFileUpload } from "react-icons/fa";
import ModuleTable from "../../../components/tables/ModuleTable";
import PopupMessage from "../../../components/PopupMessage";
import { getAllModules, deleteModule } from "../../../services/moduleService";

export default function ModuleList() {
  const navigate = useNavigate();
  const [modules, setModules] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredModules, setFilteredModules] = useState([]);
  const [popup, setPopup] = useState({ show: false, message: "", type: "success" });

  useEffect(() => {
    async function fetchModules() {
      try {
        const data = await getAllModules();
        setModules(data);
        setFilteredModules(data);
      } catch (error) {
        console.error(error);
        setPopup({ show: true, message: "Erreur lors du chargement des modules", type: "error" });
      }
    }
    fetchModules();
  }, []);

  useEffect(() => {
    const filtered = modules.filter(
      (m) =>
        m.intitule.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.semestre.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredModules(filtered);
  }, [searchTerm, modules]);

  const handleDelete = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce module ?")) return;
    try {
      await deleteModule(id);
      setModules((prev) => prev.filter((m) => m.idModule !== id));
      setFilteredModules((prev) => prev.filter((m) => m.idModule !== id));
      setPopup({ show: true, message: "Module supprimé avec succès", type: "success" });
    } catch (error) {
      console.error(error);
      setPopup({ show: true, message: "Échec de la suppression", type: "error" });
    }
  };

  return (
    <div className="min-h-screen flex">


        {popup.show && (
          <PopupMessage
            message={popup.message}
            type={popup.type}
            onClose={() => setPopup({ ...popup, show: false })}
          />
        )}

        <main className="flex-1 p-10 bg-gray-50">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
            <input
              type="search"
              placeholder="Rechercher un module..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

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
                <FaPlus /> Ajouter un module
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-300">
            <ModuleTable
              modules={filteredModules}
              onView={(id) => navigate(`/module/${id}`)}
              onEdit={(id) => navigate(`/edit-module/${id}`)}
              onDelete={handleDelete}
            />
          </div>
        </main>
      </div>

  );
}
