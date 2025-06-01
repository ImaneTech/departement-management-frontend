import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import Sidebar from "../../layouts/Sidebar";
import Header from "../../layouts/Header";

const ReunionsPage = () => {
  const [activeTab, setActiveTab] = useState(() => {
    return localStorage.getItem("activeTab") || "avenir";
  });

  const [meetings, setMeetings] = useState([]);
  const [searchDate, setSearchDate] = useState("");
  const navigate = useNavigate();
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
      });
      if (!response.ok) throw new Error("Erreur lors du chargement des réunions");
      const data = await response.json();
      setMeetings(data);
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
        body: JSON.stringify({ etat: newStatus }),
      });

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(`Erreur: ${response.status} - ${errorText}`);
      }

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

  const filteredMeetings = meetings
    .filter((m) =>
      activeTab === "toutes"
        ? true
        : (m.etat ?? "").toLowerCase() === activeTab
    )
    .filter((m) => (searchDate ? m.date === searchDate : true));

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar />

      <div className="flex-1 flex flex-col">
        <Header />

        <div className="bg-gray-100 shadow">
          <div className="max-w-6xl mx-auto flex flex-col sm:flex-row sm:justify-between sm:items-center p-4 space-y-2 sm:space-y-0 sm:space-x-4">
            <div className="flex space-x-2">
              <button
                onClick={() => setActiveTab("toutes")}
                className={`px-4 py-2 rounded ${
                  activeTab === "toutes"
                    ? "bg-blue-500 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Toutes
              </button>

              <button
                onClick={() => setActiveTab("terminee")}
                className={`px-4 py-2 rounded ${
                  activeTab === "terminee"
                    ? "bg-green-500 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                Terminées
              </button>

              <button
                onClick={() => setActiveTab("avenir")}
                className={`px-4 py-2 rounded ${
                  activeTab === "avenir"
                    ? "bg-red-500 text-white"
                    : "bg-gray-200 text-gray-700"
                }`}
              >
                À venir
              </button>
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
                className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded"
              >
                <span className="mr-1">+</span> Ajouter une réunion
              </button>

              <button
                onClick={handleAddMeeting}
                className="bg-blue-800 text-white px-4 py-2 rounded"
              >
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
                    <h3 className="text-lg font-bold text-gray-800">
                      {meeting.sujet}
                    </h3>
                    <p className="text-gray-600">
                      {meeting.date} à {meeting.heure}
                    </p>
                    <p className="text-gray-600">{meeting.lieu}</p>
                    <div className="mt-2">
                      <label
                        htmlFor={`status-${meeting.id}`}
                        className="text-sm font-medium text-gray-700 mr-2"
                      >
                        Statut :
                      </label>
                      <select
                        id={`status-${meeting.id}`}
                        value={meeting.etat}
                        onChange={(e) =>
                          handleStatusChange(meeting.id, e.target.value)
                        }
                        className="border rounded px-2 py-1 text-sm"
                      >
                        <option value="avenir">À venir</option>
                        <option value="terminee">Terminée</option>
                      </select>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleViewDetail(meeting.id)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Voir détails
                    </button>

                    {meeting.etat === "terminee" && (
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
    </div>
  );
};

export default ReunionsPage;
