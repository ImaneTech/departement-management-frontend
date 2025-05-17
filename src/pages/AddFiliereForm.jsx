import React, { useState } from 'react';
import axios from 'axios';
import Sidebar from '../layouts/Sidebar'; 

function AddFiliereForm() {
  const [filiere, setFiliere] = useState({
    nom: '',
    cycle: 'Licence',
    description: '',
  });

  const handleChange = (e) => {
    setFiliere({ ...filiere, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:8080/api/filieres', filiere);
      alert('Filière ajoutée avec succès');
      setFiliere({ nom: '', cycle: 'Licence', description: '' });
    } catch (error) {
      console.error(error);
      alert('Erreur lors de l\'ajout');
    }
  };

  return (
       <div className="min-h-screen flex">
    {/* Sidebar */}
      <Sidebar />
<div className="w-full p-8 bg-white shadow-md rounded-xl">
  <h2 className="text-2xl font-bold mb-6 text-gray-700">Ajouter une Nouvelle Filière</h2>
  <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">

    {/* Code & Nom */}
   
    <div className="flex flex-col">
      <label className="mb-1 text-gray-600">Nom de la Filière *</label>
      <input
        type="text"
        name="nom"
        value={filiere.nom}
        onChange={handleChange}
        required
        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
      />
    </div>

    {/* Cycle & État */}
    <div className="flex flex-col">
      <label className="mb-1 text-gray-600">Cycle / Grade *</label>
      <select
        name="cycle"
        value={filiere.cycle}
        onChange={handleChange}
        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
      >
        <option value="Licence">Licence</option>
        <option value="Master">Master</option>
        <option value="Ingénieur">Ingénieur</option>
        <option value="DEUST">DEUST</option>
      </select>
    </div>

    <div className="flex flex-col">
      <label className="mb-1 text-gray-600">État *</label>
      <select
        name="etat"
        value={filiere.etat}
        onChange={handleChange}
        className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
      >
        <option value="Active">Active</option>
        <option value="Inactive">Inactive</option>
        <option value="En cours d'accréditation">En cours d'accréditation</option>
      </select>
    </div>

    {/* Semestres & Capacité */}
    <div className="flex flex-col">
      <label className="mb-1 text-gray-600">Nombre de Semestres</label>
      <input
        type="number"
        name="nombreSemestre"
        value={filiere.nombreSemestre}
        onChange={handleChange}
        className="px-4 py-2 border border-gray-300 rounded-lg"
      />
    </div>

    <div className="flex flex-col">
      <label className="mb-1 text-gray-600">Capacité</label>
      <input
        type="number"
        name="capacite"
        value={filiere.capacite}
        onChange={handleChange}
        className="px-4 py-2 border border-gray-300 rounded-lg"
      />
    </div>

    {/* Niveau d'admission & Date */}
    <div className="flex flex-col">
      <label className="mb-1 text-gray-600">Niveau d'Admission</label>
      <input
        type="text"
        name="niveauAdmission"
        value={filiere.niveauAdmission}
        onChange={handleChange}
        className="px-4 py-2 border border-gray-300 rounded-lg"
      />
    </div>

    <div className="flex flex-col">
      <label className="mb-1 text-gray-600">Date de Création</label>
      <input
        type="date"
        name="dateCreation"
        value={filiere.dateCreation}
        onChange={handleChange}
        className="px-4 py-2 border border-gray-300 rounded-lg"
      />
    </div>

    {/* Responsable & Département */}
    <div className="flex flex-col">
      <label className="mb-1 text-gray-600">Responsable</label>
      <input
        type="text"
        name="responsable"
        value={filiere.responsable}
        onChange={handleChange}
        className="px-4 py-2 border border-gray-300 rounded-lg"
      />
    </div>

    <div className="flex flex-col">
      <label className="mb-1 text-gray-600">Département</label>
      <input
        type="text"
        name="departement"
        value={filiere.departement}
        onChange={handleChange}
        className="px-4 py-2 border border-gray-300 rounded-lg"
      />
    </div>

    {/* Description - full width */}
  <div className="flex flex-col">
  <label className="mb-1 text-gray-600">Description</label>
  <textarea
    name="description"
    value={filiere.description}
    onChange={handleChange}
    rows="4"
    className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
  ></textarea>
</div>

    {/* Submit button aligned right */}
    <div className="col-span-2 flex justify-end pt-4">
      <button
        type="submit"
        className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
      >
        Enregistrer la Filière
      </button>
    </div>
  </form>
</div>


</div>
  );
}

export default AddFiliereForm;
