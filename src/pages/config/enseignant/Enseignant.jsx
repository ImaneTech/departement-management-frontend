import Header from "../../../layouts/Header";
import React, { useState, useEffect } from "react";
import Sidebar from "../../../layouts/Sidebar";
import { useNavigate } from "react-router-dom";
import { FaEye, FaEdit, FaTrash, FaFileImport, FaPlus } from "react-icons/fa";
import { Eye, Pencil, Trash } from "lucide-react";

export default function EnseignantList() {
  const [enseignants, setEnseignants] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredEnseignants, setFilteredEnseignants] = useState([]);
  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const token = localStorage.getItem("token");
  const navigate = useNavigate();

  useEffect(() => {
    async function fetchEnseignants() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch("http://localhost:8080/api/enseignant", {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Erreur lors du chargement des enseignants");
        }

        const data = await response.json();
        setEnseignants(data);
        setFilteredEnseignants(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }
    fetchEnseignants();
  }, [token]);

  useEffect(() => {
    const filtered = enseignants.filter(
      (e) =>
        e.nom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.prenom.toLowerCase().includes(searchTerm.toLowerCase()) ||
        e.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredEnseignants(filtered);
  }, [searchTerm, enseignants]);

  const handleDelete = async (id) => {
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cet enseignant ?")) {
      return;
    }

    try {
      const response = await fetch(
        `http://localhost:8080/api/enseignant/${id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!response.ok) {
        throw new Error("Erreur lors de la suppression");
      }

      setEnseignants((prevEnseignants) =>
        prevEnseignants.filter((enseignant) => enseignant.id !== id)
      );
      setFilteredEnseignants((prevFiltered) =>
        prevFiltered.filter((enseignant) => enseignant.id !== id)
      );
    } catch (error) {
      console.error("Delete error:", error);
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
              placeholder="Rechercher un enseignant..."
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
                onClick={() => navigate("/add-enseignant")}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium flex items-center gap-2"
              >
                <FaPlus /> Ajouter manuellement
              </button>
            </div>
          </div>

          <div className="overflow-x-auto rounded-lg border border-gray-300">
            <table className="w-full border-collapse table-auto text-center rounded-lg overflow-hidden">
              <thead>
                <tr>
                  <th className="px-6 py-4 border-gray-300 border-r">Nom</th>
                  <th className="px-6 py-4 border-gray-300 border-r">Prénom</th>
                  <th className="px-6 py-4 border-gray-300 border-r">Email</th>
                  <th className="px-6 py-4 border-gray-300 border-r">
                    Téléphone
                  </th>
                  <th className="px-6 py-4 border-gray-300 border-r">Status</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody>
                {loading ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-4 text-center">
                      Chargement...
                    </td>
                  </tr>
                ) : error ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-4 text-center text-red-500">
                      {error}
                    </td>
                  </tr>
                ) : filteredEnseignants.length === 0 ? (
                  <tr>
                    <td colSpan="6" className="px-6 py-4 text-center text-gray-500">
                      Aucun enseignant trouvé
                    </td>
                  </tr>
                ) : (
                  filteredEnseignants.map((enseignant) => (
                    <tr
                      key={enseignant?.id?.toString() || Math.random().toString()}
                      className="bg-white border-gray-300 border-b hover:bg-gray-50"
                    >
                      <td className="px-6 py-4 border-r border-gray-300">
                        {enseignant?.nom || 'N/A'}
                      </td>
                      <td className="px-6 py-4 border-r border-gray-300">
                        {enseignant?.prenom || 'N/A'}
                      </td>
                      <td className="px-6 py-4 border-r border-gray-300">
                        {enseignant?.email || 'N/A'}
                      </td>
                      <td className="px-6 py-4 border-r border-gray-300">
                        {enseignant?.telephone || 'N/A'}
                      </td>
                      <td className="px-6 py-4 border-r border-gray-300">
                        {enseignant?.status || 'N/A'}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center items-center gap-4">
                          <button
                            onClick={() => navigate(`/view-enseignant/${enseignant?.id}`)}
                            className="text-green-600 hover:text-green-800"
                            title="Voir"
                          >
                            <Eye size={18} />
                          </button>
                          <button
                            onClick={() => navigate(`/edit-enseignant/${enseignant?.id}`)}
                            className="text-blue-600 hover:text-blue-800"
                            title="Modifier"
                          >
                            <Pencil size={18} />
                          </button>
                          <button
                            onClick={() => enseignant?.id && handleDelete(enseignant.id)}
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
