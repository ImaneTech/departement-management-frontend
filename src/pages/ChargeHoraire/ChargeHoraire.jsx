import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle, FileDown, Filter } from "lucide-react";
import AffectationTable from "../../components/tables/affectationTable";
import { chargeService } from "../../services/chargeService";
import { getAllEnseignants } from "../../services/enseignantService";
import Toast from "../../components/Toast";
import PopupMessage from "../../components/PopupMessage";

const API_URL = process.env.REACT_APP_API_URL;

export default function ChargeHoraireAccueil() {
  const [search, setSearch] = useState("");
  const [charges, setCharges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [filters, setFilters] = useState({
    session: "",
    semester: "",
    filiere: "",
  });
  const [filieres, setFilieres] = useState([]);
  const [enseignants, setEnseignants] = useState([]);
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("warning");
  const [chargeToDelete, setChargeToDelete] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [chargesData, filieresData, enseignantsData] = await Promise.all([
        chargeService.getAllCharges(),
        chargeService.fetchFilieres(),
        getAllEnseignants()
      ]);
      
      // Associer les informations des enseignants aux charges
      const chargesWithEnseignants = chargesData.map(charge => {
        const enseignant = enseignantsData.find(e => e.idEnseignent === charge.enseignantId);
        return {
          ...charge,
          enseignant: enseignant ? {
            id: enseignant.idEnseignent,
            nom: enseignant.nom,
            prenom: enseignant.prenom
          } : null
        };
      });

      setCharges(chargesWithEnseignants);
      setFilieres(filieresData);
      setEnseignants(enseignantsData);
      setError(null);
    } catch (err) {
      setError("Erreur lors du chargement des données");
      console.error("Erreur:", err);
    } finally {
      setLoading(false);
    }
  };

  const handleNewAssignment = () => {
    navigate("/affectation");
  };

  const handleDelete = (id) => {
    setChargeToDelete(id);
    setPopupMessage("Êtes-vous sûr de vouloir supprimer cette charge horaire ?");
    setPopupType("warning");
    setShowPopup(true);
  };

  const handlePopupConfirm = async () => {
    if (chargeToDelete) {
      try {
        const token = localStorage.getItem("access_token");
        const response = await fetch(`${API_URL}/charges/${chargeToDelete}`, {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          setCharges(charges.filter(charge => charge.id !== chargeToDelete));
          setToastMessage("Charge horaire supprimée avec succès");
          setToastType("success");
          setShowToast(true);
        } else {
          setToastMessage("Erreur lors de la suppression de la charge horaire");
          setToastType("error");
          setShowToast(true);
        }
      } catch (error) {
        setToastMessage("Erreur de connexion au serveur");
        setToastType("error");
        setShowToast(true);
      }
    }
    setShowPopup(false);
    setChargeToDelete(null);
  };

  // Filtrer les charges en fonction de la recherche
  const filteredCharges = charges.filter((charge) => {
    const searchLower = search.toLowerCase();
    return (
      charge.programme?.toLowerCase().includes(searchLower) ||
      charge.filiere?.nom?.toLowerCase().includes(searchLower) ||
      charge.module?.intitule?.toLowerCase().includes(searchLower) ||
      `${charge.enseignant?.nom} ${charge.enseignant?.prenom}`.toLowerCase().includes(searchLower)
    );
  });

  return (
    <div className="p-6 font-sans max-w-7xl mx-auto">
      {/* Filtres et barre de recherche */}
      <div className="flex flex-col gap-4 mb-6">
        <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
          <div className="w-full md:w-1/2 relative">
            <input
              type="text"
              placeholder="Rechercher par programme, filière, module ou enseignant..."
              className="w-full pr-10 pl-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
            <Filter className="absolute right-3 top-2.5 text-gray-400 w-5 h-5" />
          </div>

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
      </div>

      {/* Tableau des affectations */}
      <AffectationTable 
        affectations={filteredCharges}
        onDelete={handleDelete}
      />

      {showToast && (
        <Toast
          type={toastType}
          message={toastMessage}
          onClose={() => setShowToast(false)}
        />
      )}
      {showPopup && (
        <PopupMessage
          type={popupType}
          message={popupMessage}
          onClose={() => {
            setShowPopup(false);
            setChargeToDelete(null);
          }}
          onOk={handlePopupConfirm}
        />
      )}
    </div>
  );
}
