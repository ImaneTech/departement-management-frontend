import React from "react";
import { useNavigate } from "react-router-dom";

import { ChevronLeft, ChevronRight, PlusCircle, FileDown, Filter } from "lucide-react";

import AffectationTable from "../../components/tables/affectationTable";

export default function ChargeHoraireAccueil() {
  const [search, setSearch] = React.useState("");
    const navigate = useNavigate();

  const handleNewAssignment = () => {
    navigate("/affectation");
  };

  return (
    <div className="p-6 font-sans max-w-6xl mx-auto">
      {/* Barre de recherche + boutons */}
     <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4 mb-6">
  {/* Barre de recherche avec icône de filtre à droite */}
  <div className="w-full md:w-1/2 relative">
    <input
      type="text"
      placeholder="Rechercher un enseignant..."
      className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
      value={search}
      onChange={(e) => setSearch(e.target.value)}
    />
    <Filter className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
  </div>

  {/* Boutons à droite */}
  <div className="flex gap-3 self-end md:self-auto">
    <button
      onClick={() => navigate("/rapports")}
      className="flex items-center gap-2 bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 transition"
    >
      
      <FileDown size={18} />
     Rapports et bilans
    </button>

    <button
       onClick={handleNewAssignment}
      className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
    >
    
      <PlusCircle size={18} />
      Nouvelle Affectation
    </button>
  </div>
</div>


      {/* Tableau des affectations */}
      <AffectationTable searchTerm={search} />

      {/* Pagination */}
      <div className="flex justify-end items-center mt-6 gap-2">
        <button
          className="p-2 border border-gray-300 rounded hover:bg-gray-100"
          aria-label="Previous"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          className="p-2 border border-gray-300 rounded hover:bg-gray-100"
          aria-label="Next"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
