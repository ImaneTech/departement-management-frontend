import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Toast from "../../components/Toast";
import PopupMessage from "../../components/PopupMessage";

const API_URL = process.env.REACT_APP_API_URL;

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
  const [popupType, setPopupType] = useState("warning");
  const [popupAction, setPopupAction] = useState(null);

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
      const response = await fetch(`${API_URL}/reunions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(reunionData),
      });

      if (response.ok) {
        setToastMessage("La réunion a été créée avec succès !");
        setToastType("success");
        setShowToast(true);
        // Réinitialisation des champs
        setDate("");
        setIntitule("");
        setLieu("");
        setType("");
        setHeure("");
        // Attendre 1 seconde avant de naviguer pour que l'utilisateur voie le message de succès
        setTimeout(() => {
          navigate('/reunions/externes');
        }, 1000);
      } else {
        setToastMessage("Une erreur est survenue lors de la création de la réunion. Veuillez réessayer.");
        setToastType("error");
        setShowToast(true);
      }
    } catch (error) {
      setToastMessage("Une erreur de connexion est survenue. Veuillez vérifier votre connexion et réessayer.");
      setToastType("error");
      setShowToast(true);
    }
  };

  const handleSubmitClick = () => {
    if (!intitule || !date || !lieu || !type || !heure) {
      setToastMessage("Veuillez remplir tous les champs obligatoires.");
      setToastType("error");
      setShowToast(true);
      return;
    }
    setPopupMessage("Êtes-vous sûr de vouloir créer cette réunion ?");
    setPopupType("success");
    setPopupAction("submit");
    setShowPopup(true);
  };

  const handleCancel = () => {
    setPopupMessage("Êtes-vous sûr de vouloir annuler ? Toutes les données saisies seront perdues.");
    setPopupType("warning");
    setPopupAction("cancel");
    setShowPopup(true);
  };

  const handlePopupAction = () => {
    if (popupAction === "submit") {
      handleSubmit(new Event('submit'));
    } else if (popupAction === "cancel") {
      navigate('/reunions/externes');
    }
    setShowPopup(false);
  };

  const handlePopupConfirm = () => {
    if (popupAction === "cancel") {
      navigate('/reunions/externes');
    }
    setShowPopup(false);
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
          onClose={handlePopupConfirm}
          onOk={handlePopupAction}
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
            <h2 className="text-2xl font-bold text-gray-800">
              Ajouter une réunion externe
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
                type="button"
                onClick={handleCancel}
                className="px-8 py-3 bg-gray-300 hover:bg-gray-400 text-gray-800 font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200 mr-4"
              >
                Annuler
              </button>
              <button
                type="button"
                onClick={handleSubmitClick}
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
