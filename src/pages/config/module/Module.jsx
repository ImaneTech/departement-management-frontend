import Header from "../../../layouts/Header";
import React, { useState, useEffect } from "react";
import Sidebar from "../../../layouts/Sidebar";
import { useNavigate } from "react-router-dom";
import { FaFileImport, FaPlus } from "react-icons/fa";
import { Eye, Pencil, Trash } from "lucide-react";



export default function ModuleList() {
  const navigate = useNavigate();
  const [modules, setModules] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredModules, setFilteredModules] = useState([]);
  const [file, setFile] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    async function fetchModules() {
      try {
        const response = await fetch("http://localhost:8080/api/modules", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Erreur lors du chargement des modules");
        }

        const data = await response.json();
        setModules(data);
        setFilteredModules(data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchModules();
  }, [token]);

  useEffect(() => {
    const filtered = modules.filter(
      (m) =>
        m.intitule.toLowerCase().includes(searchTerm.toLowerCase()) ||
        m.semestre.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredModules(filtered);
  }, [searchTerm, modules]);

  const handleDelete = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer ce module ?"))
      return;
    try {
      const response = await fetch(`http://localhost:8080/api/modules/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Erreur lors de la suppression");
      }

      setModules((prev) => prev.filter((m) => m.id !== id));
    } catch (error) {
      console.error(error);
      alert("Échec de la suppression");
    }
  };
  
  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleFileImport = () => {
    if (!file) {
      alert("Veuillez sélectionner un fichier Excel");
      return;
    }
    alert(`Importation du fichier : ${file.name} (fonction à implémenter)`);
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
              placeholder="Rechercher un module..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="md:w-1/3 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />

            <div className="flex gap-3">
              <label
                htmlFor="file-upload"
                className="cursor-pointer inline-flex items-center gap-2 px-4 py-2 bg-green-200 text-green-800 rounded-lg hover:bg-green-300 transition-colors"
              >
                <FaFileImport /> Importer Excel
              </label>
              <input
                type="file"
                id="file-upload"
                accept=".xls,.xlsx"
                onChange={handleFileChange}
                className="hidden"
              />
              <button
                onClick={handleFileImport}
                className="px-4 py-2 bg-green-300 text-green-900 rounded-lg hover:bg-green-400 transition"
              >
                Importer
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
            <table className="w-full border-collapse table-auto text-center rounded-lg overflow-hidden">
              <thead className="bg-gray-100 text-gray-700 border-b border-gray-300">
                <tr>
                  <th className="px-6 py-4 border-gray-300 border-r">
                    Intitulé
                  </th>
                  <th className="px-6 py-4 border-gray-300 border-r">
                    Semestre
                  </th>
                  <th className="px-6 py-4 border-gray-300 border-r">
                    Heures Totales
                  </th>
                  <th className="px-6 py-4 border-gray-300 border-r">
                    Heures Cours
                  </th>
                  <th className="px-6 py-4 border-gray-300 border-r">
                    Heures TD
                  </th>
                  <th className="px-6 py-4 border-gray-300 border-r">
                    Heures TP
                  </th>
                  <th className="px-6 py-4 border-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredModules.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-6 py-6 text-center text-gray-500"
                    >
                      Aucun module trouvé.
                    </td>
                  </tr>
                ) : (
                  filteredModules.map((module) => (
                    <tr
                      key={module.id}
                      className="bg-white border-gray-300 border-b hover:bg-gray-50 cursor-pointer transition-shadow shadow-sm hover:shadow-md"
                    >
                      <td className="px-6 py-4 border-r border-gray-300">
                        {module.intitule}
                      </td>
                      <td className="px-6 py-4 border-r border-gray-300">
                        {module.semestre}
                      </td>
                      <td className="px-6 py-4 border-r border-gray-300">
                        {module.heuresTotales}
                      </td>
                      <td className="px-6 py-4 border-r border-gray-300">
                        {module.heuresCours}
                      </td>
                      <td className="px-6 py-4 border-r border-gray-300">
                        {module.heuresTD}
                      </td>
                      <td className="px-6 py-4 border-r border-gray-300">
                        {module.heuresTP}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center items-center gap-4">
                          <button
                            onClick={() =>
                              navigate(`/view-module/${module.id}`)
                            }
                            className="text-green-600 hover:text-green-800"
                            title="Voir"
                          >
                            <Eye size={18} />
                          </button>
                          <button
                            onClick={() =>
                              navigate(`/edit-module/${module.id}`)
                            }
                            className="text-blue-600 hover:text-blue-800"
                            title="Modifier"
                          >
                            <Pencil size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(module.id)}
                            className="text-red-600 hover:text-red-800"
                            title="Supprimer"
                          >
                            <Trash size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
}
