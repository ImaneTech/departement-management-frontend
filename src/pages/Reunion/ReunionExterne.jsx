import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle, Search, Calendar, Filter, ArrowLeft } from "lucide-react";
import Toast from "../../components/Toast";
import PopupMessage from "../../components/PopupMessage";
import UploadPVModal from "./UploadPVModal";
import DetailReunion from "./listeDetailReunion";

const ReunionExterne = () => {
  const [activeTab, setActiveTab] = useState(() => localStorage.getItem("activeTabExterne") || "avenir");
  const [meetings, setMeetings] = useState([]);
  const [searchDate, setSearchDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [uploadingId, setUploadingId] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState({});
  const navigate = useNavigate();
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [selectedMeetingForUpload, setSelectedMeetingForUpload] = useState(null);
  const [selectedReunionId, setSelectedReunionId] = useState(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const token = localStorage.getItem("access_token");

  useEffect(() => {
    localStorage.setItem("activeTabExterne", activeTab);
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

      const externalMeetings = data.filter(meeting => meeting.categorie === "EXTERNE");

      const sorted = externalMeetings.sort((a, b) => {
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
          meeting.id === id ? { ...meeting, status: newStatus } : meeting
        ));
        setToastMessage("Statut mis à jour avec succès");
        setToastType("success");
        setShowToast(true);
      } else {
        setToastMessage("Erreur lors de la mise à jour du statut de la réunion.");
        setToastType("error");
        setShowToast(true);
      }
    } catch (error) {
      setToastMessage("Erreur lors de la mise à jour du statut de la réunion.");
      setToastType("error");
      setShowToast(true);
    }
  };

  const handleViewDetail = (id) => {
    setSelectedReunionId(id);
    setIsDetailOpen(true);
  };

  const handleAddMeeting = () => navigate("/AddReunion");

  const handleFileChange = (e, meetingId) => {
    setSelectedFiles((prev) => ({ ...prev, [meetingId]: e.target.files[0] }));
    setUploadingId(meetingId);
  };

  const handleUploadPVClick = (meeting) => {
    setSelectedMeetingForUpload(meeting);
    setIsUploadModalOpen(true);
  };

  const handleUploadPVSuccess = () => {
    fetchMeetings(); // Recharger la liste des réunions après l'upload
  };

  const handleViewPV = async (meetingId) => {
    try {
      const response = await fetch(`http://localhost:8080/api/reunions/${meetingId}/pv-file`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });

      if (response.ok) {
        const blob = await response.blob();
        const url = window.URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `pv-reunion-${meetingId}.pdf`;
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
      {isDetailOpen && (
        <DetailReunion
          id={selectedReunionId}
          isOpen={isDetailOpen}
          onClose={() => setIsDetailOpen(false)}
        />
      )}
      <div className="max-w-7xl mx-auto">
        {/* Header avec titre et bouton retour */}
        <div className="flex items-center gap-4 mb-6">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full bg-white hover:bg-gray-100 shadow-md transition-all duration-200 hover:shadow-lg border border-gray-200"
            title="Retour"
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h1 className="text-2xl font-bold text-gray-800">Réunions Externes</h1>
        </div>

        {/* Barre de filtres et actions */}
        <div className="bg-white rounded-lg shadow-md p-4 mb-6">
          <div className="flex flex-col space-y-4">
            {/* Première ligne : Filtres de statut et bouton de création */}
            <div className="flex justify-between items-center">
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

              <button
                onClick={handleAddMeeting}
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded-lg flex items-center gap-2 shadow-md transition-all duration-200 hover:shadow-lg"
              >
                <PlusCircle size={20} />
                Ajouter une Réunion 
              </button>
            </div>

            {/* Deuxième ligne : Barre de recherche et filtre par date */}
            <div className="flex gap-4">
              <div className="flex-1">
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
        </div>

        {/* Liste des réunions */}
        <div className="space-y-4">
          {filteredMeetings.length === 0 ? (
            <div className="text-center py-12 bg-white rounded-lg shadow-md">
              <p className="text-gray-500 text-lg">Aucune réunion externe trouvée.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredMeetings.map((meeting) => (
                <div
                  key={meeting.id}
                  className={`bg-white rounded-lg shadow-md transition-all duration-200 hover:shadow-lg ${
                    meeting.etat === "terminee"
                      ? "border-l-4 bg-green-100 border-green-500 bg-green-50"
                      : meeting.etat === "avenir"
                      ? "border-l-4 bg-red-100 border-red-500 bg-red-50"
                      : "border-l-4 border-blue-500 bg-blue-50"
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
                            className={`border rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-opacity-50 ${
                              meeting.etat === "terminee"
                                ? "border-green-300 focus:ring-green-500 focus:border-green-500"
                                : meeting.etat === "avenir"
                                ? "border-red-300 focus:ring-red-500 focus:border-red-500"
                                : "border-blue-300 focus:ring-blue-500 focus:border-blue-500"
                            }`}
                          >
                            <option value="avenir">À venir</option>
                            <option value="terminee">Terminée</option>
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
                              <button
                                onClick={() => handleViewPV(meeting.id)}
                                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                              >
                                Voir PV
                              </button>
                            ) : (
                              <button
                                onClick={() => handleUploadPVClick(meeting)}
                                className="bg-yellow-500 hover:bg-yellow-600 text-white px-4 py-2 rounded-md text-sm font-medium transition-colors duration-200"
                              >
                                Upload PV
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

      {/* Upload PV Modal */}
      <UploadPVModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        meetingId={selectedMeetingForUpload?.id}
        onUploadSuccess={handleUploadPVSuccess}
      />
    </div>
  );
};

export default ReunionExterne; 