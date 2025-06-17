import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Search, FileText } from 'lucide-react';
import Toast from "../../components/Toast";
import PopupMessage from "../../components/PopupMessage";

const API_URL = process.env.REACT_APP_API_URL;

const ListePVPage = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [pvList, setPvList] = useState([]);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    const fetchPVs = async () => {
      try {
        const token = localStorage.getItem("access_token");
        const response = await fetch(`${API_URL}/reunions`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (!response.ok) {
          throw new Error("Une erreur est survenue lors du chargement des procès-verbaux");
        }

        const data = await response.json();
        setPvList(data);
      } catch (error) {
        setToastMessage("Une erreur est survenue lors du chargement des procès-verbaux. Veuillez réessayer.");
        setToastType("error");
        setShowToast(true);
      } finally {
        setLoading(false);
      }
    };

    fetchPVs();
  }, []);

  const filteredPVs = pvList.filter((pv) =>
    pv.sujet.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-purple-100">
      {showToast && (
        <Toast
          type={toastType}
          message={toastMessage}
          onClose={() => setShowToast(false)}
        />
      )}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-8">
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white/80 hover:bg-white shadow-md transition-all duration-200 hover:shadow-lg border border-gray-200"
              title="Retour"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h2 className="text-2xl font-bold text-purple-800">
              Liste des Procès-Verbaux
            </h2>
          </div>

          {/* Barre de recherche */}
          <div className="mb-8">
            <div className="relative">
              <input
                type="text"
                placeholder="Rechercher un PV..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-white/80 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
              />
              <Search className="absolute left-3 top-3.5 text-gray-400 w-5 h-5" />
            </div>
          </div>

          {/* Liste des PV */}
          <div className="space-y-4">
            {filteredPVs.length === 0 ? (
              <div className="text-center py-12 bg-white/80 rounded-lg">
                <p className="text-gray-500 text-lg">Aucun procès-verbal trouvé.</p>
              </div>
            ) : (
              filteredPVs.map((pv) => (
                <div
                  key={pv.id}
                  className="bg-white/80 p-6 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
                >
                  <div className="flex justify-between items-start">
                    <div className="space-y-2">
                      <h3 className="text-lg font-semibold text-gray-800">
                        PV - {pv.sujet}
                      </h3>
                      <div className="flex items-center gap-4 text-gray-600">
                        <div className="flex items-center">
                          <FileText className="w-4 h-4 mr-1" />
                          <span>Créé le {new Date(pv.dateCreation).toLocaleDateString()}</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <a
                        href={`${API_URL}/pv/pdf/${pv.id}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-4 py-2 bg-purple-600 hover:bg-purple-700 text-white rounded-lg transition-colors duration-200"
                      >
                        Voir PDF
                      </a>
                      <a
                        href={`${API_URL}/pv/word/${pv.id}`}
                        download
                        className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg transition-colors duration-200"
                      >
                        Télécharger Word
                      </a>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListePVPage;
