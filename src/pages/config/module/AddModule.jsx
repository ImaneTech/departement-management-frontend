import React, { useState } from 'react';
import { Button } from '../../../components/ui/button';
import Sidebar from '../../../layouts/Sidebar';
import Header from '../../../layouts/Header';

const AjouterModule = () => {
  const [formData, setFormData] = useState({
    intitule: '',
    heuresTotales: '',
    heuresCours: '',
    heuresTD: '',
    heuresTP: '',
    Nbr_heur_SORTIE: '',
    semestre: '',
    sortie: '',
  });

  const token = localStorage.getItem('token'); 

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'sortie') {
      setFormData((prev) => ({
        ...prev,
        sortie: value,
        Nbr_heur_SORTIE: value === 'avec' ? prev.Nbr_heur_SORTIE : '',
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) { 
      alert("Vous devez être connecté pour ajouter un module.");
      return;
    }

    const payload = {
      intitule: formData.intitule,
      heuresTotales: parseInt(formData.heuresTotales) || 0,
      heuresCours: parseInt(formData.heuresCours) || 0,
      heuresTD: parseInt(formData.heuresTD) || 0,
      heuresTP: parseInt(formData.heuresTP) || 0,
      Nbr_heur_SORTIE: formData.sortie === 'avec' ? parseInt(formData.Nbr_heur_SORTIE) || 0 : 0,
      semestre: formData.semestre,
      avecSortie: formData.sortie === 'avec',
    };

    try {
      const response = await fetch('http://localhost:8080/api/modules', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,  
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message);
      }

      const result = await response.json();
      alert('Module ajouté avec succès');
      console.log(result);

      setFormData({
        intitule: '',
        heuresTotales: '',
        heuresCours: '',
        heuresTD: '',
        heuresTP: '',
        Nbr_heur_SORTIE: '',
        semestre: '',
        sortie: '',
      });
    } catch (error) {
      console.error('Erreur lors de l’ajout du module :', error);
      alert('Erreur : ' + error.message);
    }
  };


  // Nouvelle fonction pour vider le formulaire
  const handleReset = () => {
    setFormData({
      intitule: '',
      heuresTotales: '',
      heuresCours: '',
      heuresTD: '',
      heuresTP: '',
      Nbr_heur_SORTIE: '',
      semestre: '',
      sortie: '',
    });
  };

  return (
  <div className="min-h-screen flex">
    <Sidebar />
    <div className="flex-1 flex flex-col">
      <Header />
      <div className="flex-1 p-10">
  
        <h2 className="text-2xl font-bold mb-6 text-gray-700">Ajouter un Module</h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
            {/* First row */}
            <div className="flex flex-col">
              <label className="mb-1 text-gray-600">Intitulé du module *</label>
              <input
                type="text"
                name="intitule"
                value={formData.intitule}
                onChange={handleChange}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-1 text-gray-600">Semestre *</label>
              <select
                name="semestre"
                value={formData.semestre}
                onChange={handleChange}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
                required
              >
                <option value="">-- Choisir --</option>
                {['S1', 'S2', 'S3', 'S4', 'S5', 'S6'].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            {/* Second row */}
            <div className="flex flex-col">
              <label className="mb-1 text-gray-600">Heures totales *</label>
              <input
                type="number"
                name="heuresTotales"
                value={formData.heuresTotales}
                onChange={handleChange}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-1 text-gray-600">Heures de cours *</label>
              <input
                type="number"
                name="heuresCours"
                value={formData.heuresCours}
                onChange={handleChange}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
                required
              />
            </div>

            {/* Third row */}
            <div className="flex flex-col">
              <label className="mb-1 text-gray-600">Heures de TP *</label>
              <input
                type="number"
                name="heuresTP"
                value={formData.heuresTP}
                onChange={handleChange}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
                required
              />
            </div>

            <div className="flex flex-col">
              <label className="mb-1 text-gray-600">Heures de TD *</label>
              <input
                type="number"
                name="heuresTD"
                value={formData.heuresTD}
                onChange={handleChange}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none"
                required
              />
            </div>

            {/* Fourth row - Sortie and Heures de sortie */}
            <div className="flex flex-col">
              <label className="mb-1 text-gray-600">Sortie *</label>
              <div className="flex items-center space-x-4 h-[42px]">
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="sortie"
                    value="avec"
                    checked={formData.sortie === 'avec'}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  Avec sortie
                </label>
                <label className="flex items-center">
                  <input
                    type="radio"
                    name="sortie"
                    value="sans"
                    checked={formData.sortie === 'sans'}
                    onChange={handleChange}
                    className="mr-2"
                  />
                  Sans sortie
                </label>
              </div>
            </div>

            <div className="flex flex-col">
              <label className="mb-1 text-gray-600">Heures de sortie</label>
              <input
                type="number"
                name="Nbr_heur_SORTIE"
                value={formData.Nbr_heur_SORTIE}
                onChange={handleChange}
                disabled={formData.sortie !== 'avec'}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-blue-300 focus:outline-none disabled:bg-gray-100 disabled:cursor-not-allowed"
              />
            </div>

            {/* Buttons */}
            <div className="col-span-2 flex justify-end space-x-4 pt-4">
              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Ajouter module
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>

  );
};

export default AjouterModule;
