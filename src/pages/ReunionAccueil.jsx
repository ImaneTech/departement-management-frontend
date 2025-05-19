import { useNavigate } from 'react-router-dom';
import React, { useState, useEffect } from 'react';
import Sidebar from '../layouts/Sidebar';

const ReunionsPage = () => {
  const [activeTab, setActiveTab] = useState('avenir');
  const [meetings, setMeetings] = useState([]);
  const navigate = useNavigate();

  const fetchMeetings = async () => {
    try {
      const url = activeTab === 'toutes'
        ? 'http://localhost:8080/reunions'
        : `http://localhost:8080/reunions/etat/${activeTab}`;
      const response = await fetch(url);
      if (!response.ok) throw new Error('Erreur réseau');
      const data = await response.json();
      console.log("Données récupérées:", data);
      setMeetings(data);
    } catch (error) {
      console.error("Erreur lors du chargement des réunions:", error);
    }
  };

  useEffect(() => {
    fetchMeetings();
  }, [activeTab]);

  const handleStatusChange = async (id, newStatus) => {
    try {
      const response = await fetch(`http://localhost:8080/reunions/${id}/etat`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newStatus)
      });
      if (response.ok) {
        fetchMeetings();
      } else {
        alert("Erreur lors de la mise à jour de l'état");
      }
    } catch (error) {
      console.error("Erreur changement statut:", error);
    }
  };

  const navigateToCreateMeeting = () => {
    navigate('/Reunion');
  };

  const handleViewDetail = (id) => {
    navigate(`/DetailReunion/${id}`);
  };

  const handleAddClick = () => {
    alert("Bouton Add cliqué !");
  };

  return (
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <header className="bg-gray-200 text-gray-800 p-4 shadow text-center">
          <h1 className="text-xl font-bold">Faculté des Sciences et Techniques – Béni Mellal</h1>
        </header>
        <div className="bg-gray-100 shadow">
          <div className="max-w-6xl mx-auto flex justify-between items-center p-4">
            <div className="flex space-x-2">
              {['toutes', 'terminee', 'avenir'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-4 py-2 rounded ${activeTab === tab ? 'bg-blue-500 text-white' : 'bg-gray-200 text-gray-700'}`}
                >
                  {tab === 'toutes' ? 'Toutes' : tab === 'terminee' ? 'Terminées' : 'À venir'}
                </button>
              ))}
            </div>
            <div className="flex space-x-2">
              <button
                onClick={navigateToCreateMeeting}
                className="bg-[#27ae60] hover:bg-[#2ecc71] text-white font-bold py-2 px-4 rounded"
              >
                <span className="mr-1">+</span> Ajouter Réunion
              </button>
              <button
                onClick={handleAddClick}
                className="bg-indigo-500 hover:bg-indigo-600 text-white font-bold py-2 px-4 rounded"
              >
                Add
              </button>
            </div>
          </div>
        </div>
        <main className="p-4 max-w-6xl mx-auto w-full">
          {meetings.length === 0 ? (
            <p className="text-center text-gray-500">Aucune réunion trouvée.</p>
          ) : (
            meetings.map(meeting => (
              <div key={meeting.id} className="bg-white p-4 rounded shadow mb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{meeting.sujet}</h3>
                    <p className="text-gray-600">{meeting.date} à {meeting.heure}</p>
                    <p className="text-gray-600">{meeting.lieu}</p>
                    <div className="mt-2">
                      <label htmlFor={`status-${meeting.id}`} className="text-sm font-medium text-gray-700 mr-2">Statut :</label>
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
                  <div className="flex space-x-2">
                    <button
                      onClick={() => handleViewDetail(meeting.id)}
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded text-sm"
                    >
                      Voir détail
                    </button>
                    {meeting.etat === 'terminee' && (
                      <button
                        onClick={() => navigate(`/PV/${meeting.id}`)}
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

