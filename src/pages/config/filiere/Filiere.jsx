import Header from "../../../layouts/Header";
import React, { useState, useEffect } from "react";
import Sidebar from "../../../layouts/Sidebar";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEdit, FaTrash, FaFileImport, FaPlus } from "react-icons/fa";
import { Eye, Pencil, Trash } from "lucide-react";

export default function FiliereList() {
  const navigate = useNavigate();
  const [filieres, setFilieres] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredFilieres, setFilteredFilieres] = useState([]);
  const [file, setFile] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    async function fetchFilieres() {
      try {
        const response = await fetch("http://localhost:8080/api/filieres", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Erreur lors du chargement des filières");
        }

        const data = await response.json();
        setFilieres(data);
        setFilteredFilieres(data);
      } catch (error) {
        console.error(error);
      }
    }
    fetchFilieres();
  }, [token]);

  useEffect(() => {
    const filtered = filieres.filter(
      (f) =>
        f.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        (f.cycle && f.cycle.toLowerCase().includes(searchTerm.toLowerCase()))
    );
    setFilteredFilieres(filtered);
  }, [searchTerm, filieres]);

  const handleDelete = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cette filière ?"))
      return;
    try {
      const response = await fetch(`http://localhost:8080/api/filieres/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Erreur lors de la suppression");
      }

      setFilieres((prev) => prev.filter((f) => f.id !== id));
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
              placeholder="Rechercher une filière..."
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
                onClick={() => navigate("/add-filiere")}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
              >
                <FaPlus /> Ajouter manuellement
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-300">
            <table className="w-full border-collapse table-auto text-center rounded-lg overflow-hidden">
              <thead className="bg-gray-100 text-gray-700 border-b border-gray-300">
                <tr>
                  <th className="px-6 py-4 border-gray-300 border-r last:border-r-0">
                    Nom
                  </th>
                  <th className="px-6 py-4 border-gray-300 border-r last:border-r-0">
                    Cycle
                  </th>
                  <th className="px-6 py-4 border-gray-300 border-r last:border-r-0">
                    État
                  </th>
                  <th className="px-6 py-4 border-gray-300 border-r last:border-r-0">
                    Responsable
                  </th>
                  <th className="px-6 py-4 border-gray-300 border-r last:border-r-0">
                    Capacité
                  </th>
                  <th className="px-6 py-4 border-gray-300 border-r last:border-r-0">
                    Date de création
                  </th>
                  <th className="px-6 py-4 border-gray-300">Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredFilieres.length === 0 ? (
                  <tr>
                    <td
                      colSpan="7"
                      className="px-6 py-6 text-center text-gray-500"
                    >
                      Aucune filière trouvée.
                    </td>
                  </tr>
                ) : (
                  filteredFilieres.map((filiere, idx) => (
                    <tr
                      key={filiere.id}
                      className={`
                        bg-white border-gray-300 border-b
                        hover:bg-gray-50 cursor-pointer transition-shadow shadow-sm hover:shadow-md
                        ${
                          idx === filteredFilieres.length - 1
                            ? "rounded-b-lg"
                            : ""
                        }
                      `}
                    >
                      <td className="px-6 py-4 border-r border-gray-300">
                        {filiere.nom}
                      </td>
                      <td className="px-6 py-4 border-r border-gray-300">
                        {filiere.cycle}
                      </td>
                      <td className="px-6 py-4 border-r border-gray-300">
                        {filiere.etat}
                      </td>
                      <td className="px-6 py-4 border-r border-gray-300">
                        {filiere.responsable}
                      </td>
                      <td className="px-6 py-4 border-r border-gray-300">
                        {filiere.capacite}
                      </td>
                      <td className="px-6 py-4 border-r border-gray-300">
                        {filiere.dateCreation
                          ? new Date(filiere.dateCreation).toLocaleDateString()
                          : "-"}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center items-center gap-4">
                          <button
                            onClick={() =>
                              alert(`Voir la filière ${filiere.nom}`)
                            }
                            className="text-green-600 hover:text-green-800"
                            title="Voir"
                          >
                            <Eye size={18} />
                          </button>
                          <button
                            onClick={() =>
                              alert(`Modifier la filière ${filiere.nom}`)
                            }
                            className="text-blue-600 hover:text-blue-800"
                            title="Modifier"
                          >
                            <Pencil size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(filiere.id)}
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
