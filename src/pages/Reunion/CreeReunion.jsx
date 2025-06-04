import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import Toast from "../../components/Toast";
import PopupMessage from "../../components/PopupMessage";

const CreateMeetingForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    subject: '',
    date: '',
    time: '',
    location: '',
    description: '',
    invitedProfessors: [],
    sendEmail: true
  });

  const [professors, setProfessors] = useState([]);
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);
  const token = localStorage.getItem("access_token");
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");
  const [showPopup, setShowPopup] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");
  const [popupType, setPopupType] = useState("success");

  useEffect(() => {
    fetch(`http://localhost:8080/api/reunions/enseignants`, {
      headers: { 'Authorization': `Bearer ${token}` }
    })
      .then((res) => {
        if (!res.ok) throw new Error(`Erreur HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        const formatted = data.map((enseignant) => ({
          id: enseignant.idEnseignent,
          name: `Pr. ${enseignant.nom} ${enseignant.prenom}`
        }));
        setProfessors(formatted);
      })
      .catch((err) => {
        console.error('Erreur lors du chargement des enseignants:', err);
      });
  }, [token]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const toggleProfessor = (professor) => {
    setFormData((prev) => {
      const exists = prev.invitedProfessors.find((p) => p.id === professor.id);
      const updated = exists
        ? prev.invitedProfessors.filter((p) => p.id !== professor.id)
        : [...prev.invitedProfessors, professor];
      return { ...prev, invitedProfessors: updated };
    });
  };

  const resetForm = () => {
    setFormData({
      subject: '',
      date: '',
      time: '',
      location: '',
      description: '',
      invitedProfessors: [],
      sendEmail: true
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = {
      sujet: formData.subject,
      date: formData.date,
      heure: formData.time,
      lieu: formData.location,
      description: formData.description,
      envoyerEmail: formData.sendEmail,
      enseignants: formData.invitedProfessors.map((prof) => ({
        idEnseignent: prof.id
      })),
      categorie: "INTERNE" 
    };

    try {
      const res = await fetch(`http://localhost:8080/api/reunions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        setToastMessage("Réunion créée avec succès !");
        setToastType("success");
        setShowToast(true);
        resetForm();
      } else {
        setToastMessage("Erreur lors de la création de la réunion.");
        setToastType("error");
        setShowToast(true);
      }
    } catch (err) {
      setToastMessage("Erreur de connexion au serveur.");
      setToastType("error");
      setShowToast(true);
    }
  };

  const handleCancel = () => {
    setPopupMessage("Voulez-vous vraiment annuler ? Toutes les données seront perdues.");
    setPopupType("warning");
    setShowPopup(true);
  };

  const handlePopupConfirm = () => {
    setToastMessage("Formulaire réinitialisé.");
    setToastType("success");
    setShowToast(true);
    resetForm();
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
          onClose={() => setShowPopup(false)}
          onOk={handlePopupConfirm}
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
              Créer une réunion
            </h2>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Colonne gauche */}
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Sujet
                  </label>
                  <input
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Entrer le sujet"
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
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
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
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white/80 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Lieu
                  </label>
                  <input
                    type="text"
                    name="location"
                    value={formData.location}
                    onChange={handleChange}
                    placeholder="Lieu de la réunion"
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white/80 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                    required
                  />
                </div>
              </div>

              {/* Colonne droite */}
              <div className="space-y-6">
                <div>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Description
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Description"
                    rows="3"
                    className="w-full p-3 border border-gray-300 rounded-lg bg-white/80 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200"
                  />
                </div>

                <div className="relative" ref={dropdownRef}>
                  <label className="block text-gray-700 text-sm font-medium mb-2">
                    Professeurs invités
                  </label>
                  <div
                    onClick={() => setShowDropdown(!showDropdown)}
                    className="cursor-pointer p-3 border border-gray-300 rounded-lg bg-white/80 hover:bg-white transition-all duration-200"
                  >
                    {formData.invitedProfessors.length > 0
                      ? `${formData.invitedProfessors.length} professeur(s) sélectionné(s)`
                      : 'Choisir des professeurs'}
                  </div>

                  {showDropdown && (
                    <div className="absolute z-10 mt-2 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-48 overflow-y-auto">
                      {professors.map((prof) => (
                        <label
                          key={prof.id}
                          className="flex items-center p-3 hover:bg-gray-50 cursor-pointer transition-colors duration-200"
                        >
                          <input
                            type="checkbox"
                            checked={formData.invitedProfessors.some((p) => p.id === prof.id)}
                            onChange={() => toggleProfessor(prof)}
                            className="mr-3 accent-blue-600"
                          />
                          {prof.name}
                        </label>
                      ))}
                    </div>
                  )}
                </div>

                <div className="flex items-center p-3 border border-gray-300 rounded-lg bg-white/80">
                  <input
                    type="checkbox"
                    name="sendEmail"
                    checked={formData.sendEmail}
                    onChange={handleChange}
                    className="mr-3 accent-blue-600"
                  />
                  <label className="text-sm font-medium text-gray-700">
                    Envoyer les invitations par Email
                  </label>
                </div>
              </div>
            </div>

            <div className="flex justify-end space-x-4 pt-6">
              <button
                type="button"
                onClick={handleCancel}
                className="px-8 py-3 bg-gray-200 hover:bg-gray-300 text-gray-700 font-medium rounded-lg shadow-sm hover:shadow transition-all duration-200"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200"
              >
                Créer la Réunion
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreateMeetingForm;
