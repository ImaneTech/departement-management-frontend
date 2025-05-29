import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../../../layouts/Header";
import Sidebar from "../../../layouts/Sidebar";
import { FaPlus, FaFileUpload } from "react-icons/fa";
import { getAllEnseignants, deleteEnseignant } from "../../../services/enseignantService";
import EnseignantTable from "../../../components/tables/EnseignantTable";

export default function EnseignantList() {
  const navigate = useNavigate();
  const [enseignants, setEnseignants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredEnseignants, setFilteredEnseignants] = useState([]);
  const [file, setFile] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getAllEnseignants();
        setEnseignants(data);
        setFilteredEnseignants(data);
      } catch (error) {
        console.error("Erreur de chargement :", error);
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

  const handleDelete = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cet enseignant ?")) {
      return;
    }

    try {
      await deleteEnseignant(id);
      setEnseignants(prev => prev.filter(e => e.idEnseignent !== id));
      setFilteredEnseignants(prev => prev.filter(e => e.idEnseignent !== id));
      alert("Enseignant supprimé avec succès");
    } catch (error) {
      console.error("Erreur lors de la suppression:", error);
      alert("Erreur lors de la suppression de l'enseignant");
    }
  };

  const handleFileChange = (e) => setFile(e.target.files[0]);
  
  
  const handleFileImport = () => {
    if (!file) return alert("Sélectionnez un fichier.");
    alert(`Import de : ${file.name} (fonction à implémenter)`);
  };

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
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
                <FaPlus /> Ajouter un Enseignant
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
    </div>
  );
}
