import React, { useState, useRef, useEffect } from 'react';
import Toast from "../../components/Toast";
import PopupMessage from "../../components/PopupMessage";
import { ArrowLeft } from "lucide-react";
import { useNavigate } from 'react-router-dom';

const API_URL = process.env.REACT_APP_API_URL;

const CreateMeetingForm = () => {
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
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [cancelPopup, setCancelPopup] = useState({ open: false });
  const [confirmPopup, setConfirmPopup] = useState({ open: false });
  const dropdownRef = useRef(null);
  const token = localStorage.getItem('access_token');
  const navigate = useNavigate();
  const [popupMessage, setPopupMessage] = useState('');
  const [popupType, setPopupType] = useState('');
  const [popupAction, setPopupAction] = useState('');
  const [showPopup, setShowPopup] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/reunions/enseignants`, {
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

  const areAllProfessorsSelected = () => {
    return professors.length > 0 && formData.invitedProfessors.length === professors.length;
  };

  const toggleSelectAll = () => {
    setFormData((prev) => ({
      ...prev,
      invitedProfessors: areAllProfessorsSelected() ? [] : professors
    }));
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

  const handleSubmitClick = () => {
    console.log("Submit clicked");
    if (!formData.subject || !formData.date || !formData.time || !formData.location) {
      setToast({ open: true, type: 'error', message: 'Veuillez remplir tous les champs obligatoires.' });
      return;
    }
    setConfirmPopup({ open: true });
  };

  const confirmSubmit = () => {
    console.log("Confirm submit");
    setConfirmPopup({ open: false });
    handleSubmit(new Event('submit'));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Form submitted", formData);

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

    console.log("Sending payload:", payload);

    try {
      const res = await fetch(`${API_URL}/reunions`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      console.log("Response status:", res.status);
      const responseData = await res.json();
      console.log("Response data:", responseData);

      if (res.ok) {
        setToast({ open: true, type: 'success', message: 'La réunion a été créée avec succès !' });
        resetForm();
        setTimeout(() => {
          navigate('/Reunion');
        }, 1000);
      } else {
        setToast({ open: true, type: 'error', message: 'Une erreur est survenue lors de la création de la réunion. Veuillez réessayer.' });
      }
    } catch (err) {
      console.error("Error submitting form:", err);
      setToast({ open: true, type: 'error', message: 'Une erreur de connexion est survenue. Veuillez vérifier votre connexion et réessayer.' });
    }
  };

  const handleCancel = () => {
    setPopupMessage("Êtes-vous sûr de vouloir annuler ? Toutes les données saisies seront perdues.");
    setPopupType("warning");
    setPopupAction("cancel");
    setShowPopup(true);
  };

  const handlePopupConfirm = () => {
    if (popupAction === "cancel") {
      navigate('/Reunion');
    }
    setShowPopup(false);
  };

  return (
    <div className="min-h-screen flex">
      {toast.open && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast({ ...toast, open: false })}
        />
      )}
      {showPopup && (
        <PopupMessage
          type={popupType}
          message={popupMessage}
          onClose={handlePopupConfirm}
          onOk={handlePopupConfirm}
        />
      )}
      {confirmPopup.open && (
        <PopupMessage
          type="success"
          message="Voulez-vous créer cette réunion ?"
          onClose={() => setConfirmPopup({ open: false })}
          onOk={confirmSubmit}
        />
      )}
      <div className="flex-1 p-10">
        <div className="flex items-center gap-4 mb-6">
          <button
            type="button"
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
            onClick={() => navigate('/Reunion')}
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h2 className="text-2xl font-bold text-gray-700">
            Créer une réunion
          </h2>
        </div>

        <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-1 font-medium">Sujet</label>
              <input
                type="text"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Entrer le sujet"
                className="w-full p-2 rounded bg-gray-100 border border-gray-300"
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Lieu</label>
              <input
                type="text"
                name="location"
                value={formData.location}
                onChange={handleChange}
                placeholder="Lieu de la réunion"
                className="w-full p-2 rounded bg-gray-100 border border-gray-300"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-1 font-medium">Date</label>
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full p-2 rounded bg-gray-100 border border-gray-300"
                required
              />
            </div>

            <div>
              <label className="block mb-1 font-medium">Heure</label>
              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                className="w-full p-2 rounded bg-gray-100 border border-gray-300"
                required
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="relative" ref={dropdownRef}>
              <label className="block mb-1 font-medium">Professeurs invités</label>
              <div
                onClick={() => setShowDropdown(!showDropdown)}
                className="cursor-pointer bg-gray-100 border border-gray-300 p-2 rounded"
              >
                {formData.invitedProfessors.length > 0
                  ? `${formData.invitedProfessors.length} professeur(s) sélectionné(s)`
                  : 'Choisir des professeurs'}
              </div>

              {showDropdown && (
                <div className="absolute z-10 w-full mt-1 bg-white border border-gray-300 rounded shadow max-h-48 overflow-y-auto">
                  <label
                    className="flex items-center p-2 hover:bg-gray-100 cursor-pointer border-b border-gray-200"
                  >
                    <input
                      type="checkbox"
                      checked={areAllProfessorsSelected()}
                      onChange={toggleSelectAll}
                      className="mr-2 accent-blue-600"
                    />
                    Tout sélectionner
                  </label>
                  {professors.map((prof) => (
                    <label
                      key={prof.id}
                      className="flex items-center p-2 hover:bg-gray-100 cursor-pointer"
                    >
                      <input
                        type="checkbox"
                        checked={formData.invitedProfessors.some((p) => p.id === prof.id)}
                        onChange={() => toggleProfessor(prof)}
                        className="mr-2 accent-blue-600"
                      />
                      {prof.name}
                    </label>
                  ))}
                </div>
              )}
            </div>

            <div>
              <label className="block mb-1 font-medium">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Description"
                rows="3"
                className="w-full p-2 rounded bg-gray-100 border border-gray-300"
              />
            </div>
          </div>

          <div className="flex items-center">
            <input
              type="checkbox"
              name="sendEmail"
              checked={formData.sendEmail}
              onChange={handleChange}
              className="mr-2 accent-blue-600"
            />
            <label className="text-sm font-medium">Envoyer les invitations par Email</label>
          </div>

          <div className="mt-4 flex justify-end space-x-4">
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray-300 text-gray-800 font-semibold px-6 py-2 rounded hover:bg-gray-400"
            >
              Annuler
            </button>
            <button
              type="button"
              onClick={handleSubmitClick}
              className="px-6 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
            >
              Créer la Réunion
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateMeetingForm;
