import React, { useEffect, useState } from "react";
import Header from "../../../layouts/Header";
import Sidebar from "../../../layouts/Sidebar";
import { useNavigate } from "react-router-dom";
import { FaPlus, FaFileUpload } from "react-icons/fa"; 

import { Eye, Pencil, Trash } from "lucide-react";
import { getAllFilieres, deleteFiliere } from "../../../services/filiereService";
 import FiliereTable from "../../../components/tables/FiliereTable";

export default function FiliereList() {
  const navigate = useNavigate();
  const [filieres, setFilieres] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredFilieres, setFilteredFilieres] = useState([]);
  const [file, setFile] = useState(null);

  useEffect(() => {
    async function fetchData() {
      try {
        const data = await getAllFilieres();
        setFilieres(data);
        setFilteredFilieres(data);
      } catch (error) {
        console.error("Erreur de chargement :", error);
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

  const handleDelete = async (id) => {
    if (!window.confirm("Confirmer la suppression ?")) return;
    try {
      await deleteFiliere(id);
      setFilieres((prev) => prev.filter((f) => f.id !== id));
    } catch (error) {
      alert("Erreur lors de la suppression.");
    }
  };

  // const handleFileChange = (e) => setFile(e.target.files[0]);
  // const handleFileImport = () => {
  //   if (!file) return alert("Sélectionnez un fichier.");
  //   alert(`Import de : ${file.name} (fonction à implémenter)`);
  // };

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
  onView={(id) => console.log("View filière", id)}
  onEdit={(id) => console.log("Edit filière", id)}
  onDelete={handleDelete}
/>

          </div>
        </main>
      </div>
    </div>
  );
}
