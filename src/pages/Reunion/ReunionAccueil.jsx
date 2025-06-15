import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle, Search, Calendar, Filter, ArrowLeft } from "lucide-react";
import Toast from "../../components/Toast";
import PopupMessage from "../../components/PopupMessage";
import DetailReunion from "./listeDetailReunion";

const ReunionsPage = () => {
  const [activeTab, setActiveTab] = useState(() => localStorage.getItem("activeTab") || "avenir");
  const [meetings, setMeetings] = useState([]);
  const [searchDate, setSearchDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [uploadingId, setUploadingId] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState({});
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");
  const [selectedReunionId, setSelectedReunionId] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("warning");
  const [selectedMeetingId, setSelectedMeetingId] = useState(null);

  const token = localStorage.getItem("access_token");

  useEffect(() => {
    localStorage.setItem("activeTab", activeTab);
  }, [activeTab]);

  const fetchMeetings = useCallback(async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/reunions`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
      });

      if (!response.ok) throw new Error("Erreur lors du chargement des réunions");
      const data = await response.json();

      const internalMeetings = data.filter(meeting => meeting.categorie === "INTERNE");

      const sorted = internalMeetings.sort((a, b) => {
        const dateTimeA = new Date(`${a.date}T${a.heure}`);
        const dateTimeB = new Date(`${b.date}T${b.heure}`);
        return dateTimeB - dateTimeA;
      });

      const enhanced = sorted.map((m) => ({
        ...m,
        pvAvailable: !!m.pvFileName,
        etat: m.etat || "avenir"
      }));

      setMeetings(enhanced);
    } catch (error) {
      console.error(error.message);
    }
  }, [token]);

  useEffect(() => {
    fetchMeetings();
  }, [fetchMeetings]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`http://localhost:8080/api/reunions/${id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ etat: newStatus })
      });

      if (response.ok) {
        setMeetings(meetings.map(meeting => 
          meeting.id === id ? { ...meeting, etat: newStatus } : meeting
        ));
        setToastMessage("Le statut de la réunion a été mis à jour avec succès.");
        setToastType("success");
        setShowToast(true);
      } else {
        setToastMessage("Une erreur est survenue lors de la mise à jour du statut. Veuillez réessayer.");
        setToastType("error");
        setShowToast(true);
      }
    } catch (error) {
      setToastMessage("Une erreur de connexion est survenue. Veuillez vérifier votre connexion et réessayer.");
      setToastType("error");
      setShowToast(true);
    }
  };

  const handleDeleteClick = (id) => {
    setSelectedMeetingId(id);
    setPopupMessage("Êtes-vous sûr de vouloir supprimer cette réunion ? Cette action est irréversible.");
    setPopupType("warning");
    setShowPopup(true);
  };

  const confirmDelete = async () => {
    try {
      const response = await fetch(`http://localhost:8080/api/reunions/${selectedMeetingId}`, {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      });

      if (response.ok) {
        setMeetings(meetings.filter(meeting => meeting.id !== selectedMeetingId));
        setToastMessage("La réunion a été supprimée avec succès.");
        setToastType("success");
        setShowToast(true);
      } else {
        setToastMessage("Une erreur est survenue lors de la suppression de la réunion. Veuillez réessayer.");
        setToastType("error");
        setShowToast(true);
      }
    } catch (error) {
      setToastMessage("Une erreur de connexion est survenue. Veuillez vérifier votre connexion et réessayer.");
      setToastType("error");
      setShowToast(true);
    }
    setShowPopup(false);
  };

  const handleViewDetail = (id) => {
    setSelectedReunionId(id);
    setIsDetailOpen(true);
  };
  const handleCreateMeeting = () => navigate("/Reunion");
  const handleGeneratePV = (id) => navigate(`/PV/${id}`);

  const handleViewPV = async (meetingId, format) => {
    try {
      const response = await fetch(`http://localhost:8080/api/reunions/${meetingId}/pv-file?format=${format}`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `pv-reunion-${meetingId}.${format}`;
        document.body.appendChild(a);
        a.click();
        window.URL.revokeObjectURL(url);
        document.body.removeChild(a);
      } else {
        setToastMessage("Erreur lors du téléchargement du PV");
        setToastType("error");
        setShowToast(true);
      }
    } catch (error) {
      setToastMessage("Erreur lors du téléchargement du PV");
      setToastType("error");
      setShowToast(true);
    }
  };

  const filteredMeetings = meetings
    .filter((m) => (activeTab === "toutes" ? true : (m.etat ?? "").toLowerCase() === activeTab))
    .filter((m) => (searchDate ? m.date === searchDate : true))
    .filter((m) => 
      searchQuery ? 
        m.sujet.toLowerCase().includes(searchQuery.toLowerCase()) ||
        m.lieu.toLowerCase().includes(searchQuery.toLowerCase())
      : true
    );

  return (
    <div className="min-h-screen bg-gray-50 p-4">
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
          onOk={confirmDelete}
        />
      )}
      {isDetailOpen && (
        <DetailReunion
          id={selectedReunionId}
          isOpen={isDetailOpen}
          onClose={() => setIsDetailOpen(false)}
        />
      )}
      <div className="max-w-7xl mx-auto">
        {/* Header avec titre et bouton retour */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => navigate(-1)}
              className="w-10 h-10 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 shadow-md transition-all duration-200 hover:shadow-lg border border-gray-200"
              title="Retour"
            >
              <ArrowLeft className="w-5 h-5 text-gray-600" />
            </button>
            <h1 className="text-2xl font-bold text-gray-800">Mes Réunions</h1>
          </div>

          <button
            onClick={handleCreateMeeting}
            className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 shadow-md transition-all duration-200 hover:shadow-lg"
          >
            <PlusCircle size={20} />
            Nouvelle Réunion 
          </button>
        </div>

        {/* Barre de filtres et actions */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex items-center justify-between gap-4">
            <div className="inline-flex rounded-lg shadow-sm bg-gray-50 p-1">
              {["toutes", "terminee", "avenir"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-6 py-2 rounded-md font-medium transition-all duration-200 ${
                    activeTab === tab
                      ? tab === "terminee"
                        ? "bg-green-500 text-white shadow-md"
                        : tab === "avenir"
                        ? "bg-red-500 text-white shadow-md"
                        : "bg-blue-500 text-white shadow-md"
                      : "text-gray-600 hover:bg-gray-100"
                  }`}
                >
                  {tab === "toutes" ? "Toutes" : tab === "terminee" ? "Terminées" : "À venir"}
                </button>
              ))}
            </div>

            <div className="flex-1 max-w-md">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Rechercher par sujet ou lieu..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <Search className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
              </div>
            </div>

            <div className="w-64">
              <div className="relative">
                <input
                  type="date"
                  value={searchDate}
                  onChange={(e) => setSearchDate(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <Calendar className="absolute left-3 top-2.5 text-gray-400 w-5 h-5" />
              </div>
            </div>
          </div>
        </div>

        {/* Liste des réunions */}
 <div className="space-y-4">
  {filteredMeetings.length === 0 ? (
    <div className="text-center py-12 bg-white rounded-lg shadow-md">
      <p className="text-gray-500 text-lg">Aucune réunion interne trouvée.</p>
    </div>
  ) : (
    <div className="grid grid-cols-1 gap-4">
              {filteredMeetings.map((meeting) => (
                <div
                  key={meeting.id}
                  className={`rounded-lg shadow-md transition-all duration-200 hover:shadow-lg ${
                    meeting.etat === "terminee"
                      ? "bg-green-50"
                      : meeting.etat === "avenir"
                      ? "bg-red-50"
                      : "bg-blue-50"
                  }`}
                >
                  <div className="p-6">
                    <div className="flex justify-between items-start">
                      <div className="space-y-2">
                        <h3 className={`text-xl font-bold ${
                          meeting.etat === "terminee"
                            ? "text-green-800"
                            : meeting.etat === "avenir"
                            ? "text-red-800"
                            : "text-blue-800"
                        }`}>{meeting.sujet}</h3>
                        <div className="flex items-center space-x-4 text-gray-600">
                          <div className="flex items-center">
                            <Calendar className="w-4 h-4 mr-1" />
                            <span>{meeting.date}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="mr-1">à</span>
                            <span>{meeting.heure}</span>
                          </div>
                          <div className="flex items-center">
                            <span className="mr-1">•</span>
                            <span>{meeting.lieu}</span>
                          </div>
                        </div>

                        <div className="flex items-center space-x-2">
                          <span className={`text-sm font-medium ${
                            meeting.etat === "terminee"
                              ? "text-green-700"
                              : meeting.etat === "avenir"
                              ? "text-red-700"
                              : "text-blue-700"
                          }`}>Statut :</span>
                          <select
                            value={meeting.etat}
                            onChange={(e) => handleStatusChange(meeting.id, e.target.value)}
                            className={`px-3 py-1.5 text-sm rounded-md font-medium transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-opacity-50 ${
                              meeting.etat === "terminee"
                                ? "bg-green-100 text-green-800 border border-green-200 focus:ring-green-500"
                                : meeting.etat === "avenir"
                                ? "bg-red-100 text-red-800 border border-red-200 focus:ring-red-500"
                                : "bg-blue-100 text-blue-800 border border-blue-200 focus:ring-blue-500"
                            }`}
                          >
                            <option value="avenir" className="bg-white text-gray-800">À venir</option>
                            <option value="terminee" className="bg-white text-gray-800">Terminée</option>
                          </select>
                        </div>
                      </div>

                      <div className="flex flex-col items-end space-y-2">
                        <button
                          onClick={() => handleViewDetail(meeting.id)}
                          className={`px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                            meeting.etat === "terminee"
                              ? "bg-green-500 hover:bg-green-600 text-white"
                              : meeting.etat === "avenir"
                              ? "bg-red-500 hover:bg-red-600 text-white"
                              : "bg-blue-500 hover:bg-blue-600 text-white"
                          }`}
                        >
                          Voir détails
                        </button>

                        {meeting.etat === "terminee" && (
                          <>
                            {meeting.pvAvailable ? (
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleViewPV(meeting.id, 'pdf')}
                                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center gap-1"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                    <polyline points="14 2 14 8 20 8"></polyline>
                                    <line x1="16" y1="13" x2="8" y2="13"></line>
                                    <line x1="16" y1="17" x2="8" y2="17"></line>
                                    <polyline points="10 9 9 9 8 9"></polyline>
                                  </svg>
                                  PDF
                                </button>
                                <button
                                  onClick={() => handleViewPV(meeting.id, 'docx')}
                                  className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200 flex items-center gap-1"
                                >
                                  <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                                    <polyline points="14 2 14 8 20 8"></polyline>
                                    <line x1="16" y1="13" x2="8" y2="13"></line>
                                    <line x1="16" y1="17" x2="8" y2="17"></line>
                                    <polyline points="10 9 9 9 8 9"></polyline>
                                  </svg>
                                  Word
                                </button>
                              </div>
                            ) : (
                              <button
                                onClick={() => handleGeneratePV(meeting.id)}
                                className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                              >
                                Générer PV
                              </button>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReunionsPage;
