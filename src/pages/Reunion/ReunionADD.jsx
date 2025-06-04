import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Toast from "../../components/Toast";
import PopupMessage from "../../components/PopupMessage";

const FormulaireReunion = () => {
  const navigate = useNavigate();
  const [date, setDate] = useState("");
  const [intitule, setIntitule] = useState("");
  const [lieu, setLieu] = useState("");
  const [type, setType] = useState("");
  const [heure, setHeure] = useState("");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("success");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const reunionData = {
      sujet: intitule,
      date: date,
      lieu: lieu,
      heure: heure,
      type: type,
      categorie: "EXTERNE", 
    };

    const token = localStorage.getItem("access_token");

    try {
      const response = await fetch(`http://localhost:8080/api/reunions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(reunionData),
      });

      if (response.ok) {
        setToastMessage("Réunion enregistrée avec succès !");
        setToastType("success");
        setShowToast(true);
        // Réinitialisation des champs
        setDate("");
        setIntitule("");
        setLieu("");
        setType("");
        setHeure("");
      } else {
        setToastMessage("Une erreur s'est produite lors de l'enregistrement.");
        setToastType("error");
        setShowToast(true);
      }
    } catch (error) {
      setToastMessage("Erreur de connexion au serveur.");
      setToastType("error");
      setShowToast(true);
    }
  };

  
  return (
    <div className="min-h-screen bg-white">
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
          onClose={() => setShowPopup(false)}
          onOk={() => setShowPopup(false)}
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
            <h2 className="text-2xl font-bold text-blue-800">
              Ajouter une réunion reçue par email
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Colonne gauche */}
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Intitulé de la réunion
                  </label>
                  <input
                    type="text"
                    value={intitule}
                    onChange={(e) => setIntitule(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white/80 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Date
                  </label>
                  <input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white/80 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Heure
                  </label>
                  <input
                    type="time"
                    value={heure}
                    onChange={(e) => setHeure(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white/80 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  />
                </div>
              </div>

              {/* Colonne droite */}
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Lieu de la réunion
                  </label>
                  <input
                    type="text"
                    value={lieu}
                    onChange={(e) => setLieu(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white/80 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Type de réunion
                  </label>
                  <select
                    value={type}
                    onChange={(e) => setType(e.target.value)}
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white/80 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  >
                    <option value="" disabled>
                      Sélectionner un type
                    </option>
                    <option value="commissionScientifique">
                      Réunion de commission scientifique
                    </option>
                    <option value="commissionPedagogique">
                      Réunion de commission pédagogique
                    </option>
                    <option value="commissionFinanciere">
                      Réunion de commission financière
                    </option>
                    <option value="commissionParascolaire">
                      Réunion de Commission parascolaire
                    </option>
                    <option value="ConseilUniversite">
                      Réunion de Conseil d'université
                    </option>
                    <option value="ConseilEtablissement">
                      Réunion de Conseil d'établissement
                    </option>
                  </select>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-6">
              <button
                type="submit"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
              >
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default FormulaireReunion;
