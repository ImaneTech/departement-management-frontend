import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { PlusCircle} from "lucide-react";



const ReunionsPage = () => {
  const [activeTab, setActiveTab] = useState(() => localStorage.getItem("activeTab") || "avenir");
  const [meetings, setMeetings] = useState([]);
  const [searchDate, setSearchDate] = useState("");
  const [uploadingId, setUploadingId] = useState(null);
  const [selectedFiles, setSelectedFiles] = useState({});
  const navigate = useNavigate();

  // Get token from localStorage (or other source)
  const token = localStorage.getItem("token");

  useEffect(() => {
    localStorage.setItem("activeTab", activeTab);
  }, [activeTab]);

  const fetchMeetings = useCallback(async () => {
    try {
      const response = await fetch("http://localhost:8080/api/reunions", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
        credentials: "include",
      });

      if (!response.ok) throw new Error("Erreur lors du chargement des réunions");
      const data = await response.json();

      const sorted = data.sort((a, b) => {
        const dateTimeA = new Date(`${a.date}T${a.heure}`);
        const dateTimeB = new Date(`${b.date}T${b.heure}`);
        return dateTimeB - dateTimeA;
      });

      const enhanced = sorted.map((m) => ({
        ...m,
        pvAvailable: !!m.pvFileName, // ou m.pvFileData si champ utilisé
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
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
body: JSON.stringify({ etat: newStatus })      });

      if (!response.ok) throw new Error("Erreur lors de la mise à jour du statut");
      fetchMeetings();
    } catch (error) {
      console.error(error.message);
      alert("Erreur lors de la mise à jour du statut de la réunion.");
    }
  };

  const handleViewDetail = (id) => navigate(`/DetailReunion/${id}`);
  const handleCreateMeeting = () => navigate("/Reunion");
  const handleAddMeeting = () => navigate("/AddReunion");
  const handleGeneratePV = (id) => navigate(`/PV/${id}`);

  const handleFileChange = (e, meetingId) => {
    setSelectedFiles((prev) => ({ ...prev, [meetingId]: e.target.files[0] }));
    setUploadingId(meetingId);
  };

  const handleUploadPV = async (meetingId) => {
    const file = selectedFiles[meetingId];
    if (!file) {
      alert("Veuillez sélectionner un fichier.");
      return;
    }

    const formData = new FormData();
    formData.append("file", file);

    try {
      const response = await fetch(`http://localhost:8080/api/reunions/${meetingId}/upload-pv`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });

      if (!response.ok) throw new Error("Échec de l’upload du PV.");
      alert("PV téléchargé avec succès !");
      await fetchMeetings(); // Recharge les données
      setSelectedFiles((prev) => ({ ...prev, [meetingId]: null }));
      setUploadingId(null);
    } catch (error) {
      console.error(error.message);
      alert("Erreur lors de l’upload du PV.");
    }
  };

  const filteredMeetings = meetings
    .filter((m) => (activeTab === "toutes" ? true : (m.etat ?? "").toLowerCase() === activeTab))
    .filter((m) => (searchDate ? m.date === searchDate : true));

    
  return (
    <div className="min-h-screen flex bg-gray-50">
    

        <div className="bg-gray-100 shadow">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="flex space-x-2">
              {["toutes", "terminee", "avenir"].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded font-medium transition ${
                    activeTab === tab
                      ? tab === "terminee"
                        ? "bg-green-500 text-white"
                        : tab === "avenir"
                        ? "bg-red-500 text-white"
                        : "bg-blue-500 text-white"
                      : "bg-gray-200 text-gray-700"
                  }`}
                >
                  {tab === "toutes" ? "Toutes" : tab === "terminee" ? "Terminées" : "À venir"}
                </button>
              ))}
            </div>

            <div className="flex flex-wrap gap-2 items-center">
              <input
                type="date"
                value={searchDate}
                onChange={(e) => setSearchDate(e.target.value)}
                className="border rounded px-3 py-2 text-sm"
              />
              <button

  onClick={handleCreateMeeting}
  className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded flex items-center gap-2"
>
  <PlusCircle size={18} />
  Nouvelle Réunion
</button>

              <button
                onClick={handleAddMeeting}
                className="bg-blue-800 text-white px-4 py-2 rounded"

              >
                <span className="mr-1">+</span> Ajouter une réunion
              </button>

              <button onClick={handleAddMeeting} className="bg-blue-800 text-white px-4 py-2 rounded">
                Add
              </button> 
            </div>
          </div>
        </div>

        <main className="p-4 max-w-6xl mx-auto w-full">
          {filteredMeetings.length === 0 ? (
            <p className="text-center text-gray-500">Aucune réunion trouvée.</p>
          ) : (
            filteredMeetings.map((meeting) => (
              <div
                key={meeting.id}
                className={`bg-white p-4 rounded shadow mb-4 border-2 ${
                  meeting.etat === "terminee"
                    ? "border-green-500"
                    : meeting.etat === "avenir"
                    ? "border-red-500"
                    : "border-gray-300"
                }`}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{meeting.sujet}</h3>
                    <p className="text-gray-600">{meeting.date} à {meeting.heure}</p>
                    <p className="text-gray-600">{meeting.lieu}</p>

                    <div className="mt-2">
                      <label htmlFor={`status-${meeting.id}`} className="text-sm font-medium text-gray-700 mr-2">
                        Statut :
                      </label>
                      <select
                        id={`status-${meeting.id}`}
                        value={meeting.etat}
                        onChange={(e) => handleStatusChange(meeting.id, e.target.value)}
                        className="border rounded px-2 py-1 text-sm"
                      >
                        <option value="avenir">À venir</option>
                        <option value="terminee">Terminée</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex flex-col items-end space-y-2">
                    <button
                      onClick={() => handleViewDetail(meeting.id)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Voir détails
                    </button>

                    {meeting.etat === "terminee" && meeting.categorie === "ReunionInvitee" && (
                      <>
                        {meeting.pvAvailable ? (
                          <a
                            href={`http://localhost:8080/api/reunions/${meeting.id}/pv-file`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="bg-indigo-600 hover:bg-indigo-700 text-white px-3 py-1 rounded text-sm"
                          >
                            Voir PV
                          </a>
                        ) : (
                          <>
                            <button
                              onClick={() => setUploadingId(meeting.id)}
                              className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded text-sm"
                            >
                              Upload PV
                            </button>
                            {uploadingId === meeting.id && (
                              <div className="flex space-x-2 items-center mt-1">
                                <input
                                  type="file"
                                  onChange={(e) => handleFileChange(e, meeting.id)}
                                  className="text-sm"
                                />
                                <button
                                  onClick={() => handleUploadPV(meeting.id)}
                                  className="bg-blue-600 text-white px-2 py-1 rounded text-sm"
                                >
                                  Enregistrer
                                </button>
                              </div>
                            )}
                          </>
                        )}
                      </>
                    )}

                    {meeting.etat === "terminee" &&
                      meeting.categorie !== "ReunionInvitee" && (
                        <button
                          onClick={() => handleGeneratePV(meeting.id)}
                          className="bg-green-500 hover:bg-green-600 text-white px-3 py-1 rounded text-sm"
                        >
                          Générer PV
                        </button>
                      )}
                  </div>
                </div>
              </div>
            ))
          )}
        </main>
      </div>
  
  );
};

export default ReunionsPage;
