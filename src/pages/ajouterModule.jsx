import React, { useState } from 'react';
import { Button } from '../components/ui/button';

const AjouterModule = () => {
  const [formData, setFormData] = useState({
    intitule: '',
    heuresTotales: '',
    heuresCours: '',
    heuresTD: '',
    heuresTP: '',
    Nbr_heur_SORTIE: '',
    semestre: '',
    sortie: '', // utilisé uniquement pour la logique de radio (avec/sans)
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === 'sortie') {
      setFormData((prev) => ({
        ...prev,
        sortie: value,
        Nbr_heur_SORTIE: value === 'avec' ? prev.Nbr_heur_SORTIE : '', // reset si "sans"
      }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Construction du payload conforme à l'entité Java
    const payload = {
      intitule: formData.intitule,
      heuresTotales: parseInt(formData.heuresTotales) || 0,
      heuresCours: parseInt(formData.heuresCours) || 0,
      heuresTD: parseInt(formData.heuresTD) || 0,
      heuresTP: parseInt(formData.heuresTP) || 0,
      Nbr_heur_SORTIE: formData.sortie === 'avec' ? parseInt(formData.Nbr_heur_SORTIE) || 0 : 0,
      semestre: formData.semestre,
      avecSortie: formData.sortie === 'avec', // booléen attendu côté backend
    };

    try {
      const response = await fetch('http://localhost:8080/modules', {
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

      // Réinitialisation du formulaire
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

  return (
    <div className="flex-1 p-10">
      <h2 className="text-2xl font-bold mb-6">Ajouter Module</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {/* Champ Intitulé */}
        <div>
          <label className="block mb-2 font-medium">Intitulé de module</label>
          <input
            type="text"
            name="intitule"
            value={formData.intitule}
            onChange={handleChange}
            className="w-full p-2 border rounded"
          />
        </div>

        {/* Semestre */}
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

        {/* Heures totales */}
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

        {/* Heures de cours */}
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

        {/* Heures de TP */}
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

        {/* Heures de TD */}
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

        {/* Sortie : avec / sans */}
        <div>
          <label className="block mb-2 font-medium">Sortie</label>
          <div className="flex items-center space-x-4">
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

        {/* Heures de sortie */}
        <div>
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

        {/* Boutons */}
        <div className="col-span-2 flex justify-end space-x-4 mt-4">
          <Button
            variant="outline"
            type="button"
            onClick={() =>
              setFormData({
                intitule: '',
                heuresTotales: '',
                heuresCours: '',
                heuresTD: '',
                heuresTP: '',
                Nbr_heur_SORTIE: '',
                semestre: '',
                sortie: '',
              })
            }
          >
            Annuler
          </Button>
          <Button type="submit">Ajouter module</Button>
        </div>
      </form>
    </div>
  );
};

export default AjouterModule;
