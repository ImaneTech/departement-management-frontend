import React, { useState, useRef, useEffect } from 'react';
import Sidebar from '../../layouts/Sidebar';
import Header from '../../layouts/Header';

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
  const dropdownRef = useRef(null);

  const token = localStorage.getItem('access_token'); // get token

  // Load professors with Authorization header
  useEffect(() => {
    fetch('http://localhost:8080/api/reunions/enseignants', {
      headers: {
        'Authorization': `Bearer ${token}`
      }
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

  // Close dropdown if click outside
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
      }))
    };

    try {
      const res = await fetch('http://localhost:8080/api/reunions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });

      if (res.ok) {
        alert('Réunion créée avec succès !');
        resetForm();
      } else {
        alert('Erreur lors de la création');
      }
    } catch (err) {
      alert('Erreur serveur');
    }
  };

  const handleCancel = () => {
    if (window.confirm('Voulez-vous vraiment annuler ? Toutes les données seront perdues.')) {
      resetForm();
    }
  };

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="flex-1 p-10">
          <h2 className="text-3xl font-bold mb-8">Créer une réunion</h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
              <div>
                <label className="block mb-1 font-medium">Sujet de la réunion</label>
                <input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="Entrer le Sujet de la réunion"
                  className="w-full p-2 rounded bg-gray-100 border border-gray-300 text-gray-700"
                  required
                />
              </div>

              <div>
                <label className="block mb-1 font-medium">Date</label>
                <input
                  type="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  className="w-full p-2 rounded bg-gray-100 border border-gray-300 text-gray-700"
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
                  className="w-full p-2 rounded bg-gray-100 border border-gray-300 text-gray-700"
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
                  placeholder="Saisir le lieu "
                  className="w-full p-2 rounded bg-gray-100 border border-gray-300 text-gray-700"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block mb-1 font-medium">Description</label>
              <textarea
                name="description"
                value={formData.description}
                onChange={handleChange}
                placeholder="Description"
                className="w-full p-2 rounded bg-gray-100 border border-gray-300 text-gray-700"
                rows="3"
              ></textarea>
            </div>

            <div className="relative" ref={dropdownRef}>
              <label className="block mb-1 font-medium">Inviter des Professeurs</label>
              <div
                onClick={() => setShowDropdown(!showDropdown)}
                className="cursor-pointer bg-gray-100 border border-gray-300 p-2 rounded text-gray-700"
              >
                {formData.invitedProfessors.length > 0
                  ? `${formData.invitedProfessors.length} professeur(s) sélectionné(s)`
                  : 'Choisir des professeurs'}
              </div>

              {showDropdown && (
                <div className="absolute z-10 mt-2 bg-white border border-gray-300 rounded shadow w-full max-h-48 overflow-y-auto">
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
                type="submit"
                className="px-6 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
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
