import React from "react";
import { FileDown, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";

const token = localStorage.getItem("access_token");
const API_URL = process.env.REACT_APP_API_URL;

const RapportsPage = () => {
  const navigate = useNavigate();

  const handleExportBilan = async () => {
    const res = await fetch(`${API_URL}/export/bilan-global`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
    });
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bilan_global.xlsx";
    a.click();
  };

  const handleExportAdmin = async () => {
    const res = await fetch(`${API_URL}/export/bilan-admin`, {
      method: "GET",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      credentials: "include",
    });
    const blob = await res.blob();
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "bilan_admin.xlsx";
    a.click();
  };

  const rapports = [
    {
      id: "bilanGlobal",
      titre: "Bilan Global par Enseignant",
      description:
        "Exportez un rapport global détaillé des charges horaires par enseignant.",
      handler: handleExportBilan,
    },
    {
      id: "bilanAdmin",
      titre: "Bilan Administratif",
      description:
        "Rapport destiné à l'administration incluant les totaux par filière et cycle.",
      handler: handleExportAdmin,
    },
  ];

  return (
    <div className="p-6 max-w-4xl mx-auto font-sans">
      <div className="flex items-center gap-4 mb-8">
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300 transition-colors"
          onClick={() => navigate("/charge-horaire")}
          aria-label="Retour"
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold">Exporter les Rapports</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {rapports.map(({ id, titre, description, handler }) => (
          <div
            key={id}
            className="bg-green-50 rounded-xl p-6 shadow-lg border border-green-100 hover:shadow-xl transition-all duration-300"
          >
            <div className="flex flex-col h-full">
              <div className="flex-grow">
                <h2 className="text-xl font-semibold mb-3 text-green-800">{titre}</h2>
                <p className="text-green-700 mb-6">{description}</p>
              </div>
              
              <div className="mt-auto pt-4 border-t border-green-200">
                <button
                  onClick={handler}
                  className="w-full bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-2 font-medium"
                >
                  <FileDown size={18} />
                  Exporter Excel
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default RapportsPage;
