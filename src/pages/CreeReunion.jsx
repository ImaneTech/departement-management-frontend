import React, { useState } from 'react';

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

  const professors = [
    'Pr. Youssef SAADI',
    'Pr. Najlae EL IDRISSI',
    'Pr. Youssef EL MORBIT',
    'Pr. Abd ellatih HAIR'
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleProfessorsChange = (e) => {
    const selected = Array.from(e.target.selectedOptions, (option) => option.value);
    setFormData((prev) => ({
      ...prev,
      invitedProfessors: selected
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await fetch('http://localhost:8080/api/meetings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });

      if (res.ok) {
        alert('Réunion créée avec succès !');
      } else {
        alert('Erreur lors de la création');
      }
    } catch (err) {
      alert('Erreur serveur');
    }
  };

  return (
    <div className="max-w-6xl mx-auto p-10">
      <h2 className="text-3xl font-bold mb-8">Créer une réunion</h2>

      <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-6">
        
        {/* Bloc Sujet, Date, Heure, Lieu avec espacement uniforme */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          {/* Sujet */}
          <div>
            <label className="block mb-1 font-medium">Sujet de la réunion</label>
            <input
              type="text"
              name="subject"
              value={formData.subject}
              onChange={handleChange}
              placeholder="Entrer le Sujet de la réunion"
              className="w-full p-2 rounded bg-blue-50 border border-blue-200 text-gray-700"
              required
            />
          </div>



          {/* Date */}
          <div>
            <label className="block mb-1 font-medium">Date</label>
            <input
              type="date"
              name="date"
              value={formData.date}
              onChange={handleChange}
              className="w-full p-2 rounded bg-blue-50 border border-blue-200 text-gray-700"
              required
            />
          </div>

          {/* Heure */}
          <div>
            <label className="block mb-1 font-medium">Heure</label>
            <input
              type="time"
              name="time"
              value={formData.time}
              onChange={handleChange}
              className="w-full p-2 rounded bg-blue-50 border border-blue-200 text-gray-700"
              required
            />
          </div>

          {/* Lieu */}
          <div>
            <label className="block mb-1 font-medium">Lieu</label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              placeholder="Saisir le lieu ou le lien de la réunion"
              className="w-full p-2 rounded bg-blue-50 border border-blue-200 text-gray-700"
              required
            />
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            placeholder="Description"
            className="w-full p-2 rounded bg-blue-50 border border-blue-200 text-gray-700"
            rows="3"
          ></textarea>
        </div>

        {/* Professeurs */}
        <div>
          <label className="block mb-1 font-medium">Inviter des Professeurs</label>
          <select
            multiple
            name="invitedProfessors"
            value={formData.invitedProfessors}
            onChange={handleProfessorsChange}
            className="w-full p-2 rounded bg-blue-50 border border-blue-200 text-gray-700"
          >
            {professors.map((prof, i) => (
              <option key={i} value={prof}>
                {prof}
              </option>
            ))}
          </select>
          <div className="text-sm text-gray-600 mt-1">
            {formData.invitedProfessors.length} professeur(s) sélectionné(s)
          </div>
        </div>

        {/* Checkbox */}
        <div className="flex items-center">
          <input
            type="checkbox"
            name="sendEmail"
            checked={formData.sendEmail}
            onChange={handleChange}
            className="mr-2"
          />
          <label className="text-sm font-medium">Envoyer les invitations par Email</label>
        </div>

        {/* Bouton */}
        <div className="mt-4">
          <button
            type="submit"
            className="bg-blue-600 text-white font-semibold px-6 py-2 rounded hover:bg-blue-700 float-right"
          >
            Créer la Réunion
          </button>
        </div>
      </form>
    </div>
  );
};

export default CreateMeetingForm;
