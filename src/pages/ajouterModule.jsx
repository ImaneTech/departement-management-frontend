import React, { useState } from 'react';
import { Button } from '../components/ui/button';
import Sidebar from '../layouts/Sidebar';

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
    <div className="min-h-screen flex bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-8">
        <div className="w-full bg-white p-10 rounded shadow-lg">
          <h2 className="text-3xl font-bold mb-8 text-gray-800 text-center">Ajouter un Module</h2>

          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block mb-2 font-medium">Intitulé du module</label>
              <input
                type="text"
                name="intitule"
                value={formData.intitule}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Semestre</label>
              <select
                name="semestre"
                value={formData.semestre}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              >
                <option value="">-- Choisir --</option>
                {['S1', 'S2', 'S3', 'S4', 'S5', 'S6'].map((s) => (
                  <option key={s} value={s}>{s}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-2 font-medium">Heures totales</label>
              <input
                type="number"
                name="heuresTotales"
                value={formData.heuresTotales}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Heures de cours</label>
              <input
                type="number"
                name="heuresCours"
                value={formData.heuresCours}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Heures de TP</label>
              <input
                type="number"
                name="heuresTP"
                value={formData.heuresTP}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div>
              <label className="block mb-2 font-medium">Heures de TD</label>
              <input
                type="number"
                name="heuresTD"
                value={formData.heuresTD}
                onChange={handleChange}
                className="w-full p-2 border rounded"
              />
            </div>

            <div className="md:col-span-2">
              <label className="block mb-2 font-medium">Sortie</label>
              <div className="flex items-center space-x-6">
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

            <div className="md:col-span-2">
              <label className="block mb-2 font-medium">Heures de sortie</label>
              <input
                type="number"
                name="Nbr_heur_SORTIE"
                value={formData.Nbr_heur_SORTIE}
                onChange={handleChange}
                disabled={formData.sortie !== 'avec'}
                className="w-full p-2 border rounded bg-gray-100 disabled:cursor-not-allowed"
              />
            </div>

            <div className="col-span-2 flex justify-end space-x-4 mt-4">
                  <button
  type="button"
  onClick={handleReset}
  className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition duration-200"
>
  Annuler
</button>
              <Button type="submit">
                Ajouter module
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AjouterModule;
