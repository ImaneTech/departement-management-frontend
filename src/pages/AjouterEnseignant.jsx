import React, { useState } from 'react';
import { Button } from '../components/ui/button';

const AjouterEnseignant = () => {
  const [formData, setFormData] = useState({
    nom: '',
    prenom: '',
    telephone: '',
    email: '',
    dateNaissance: '',
    adresse: '',
    sexe: 'Homme',
    status: '',
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === 'status') {
      setFormData((prev) => ({ ...prev, status: value }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch('http://localhost:8080/enseignent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message);
      }

      const result = await response.json();
      alert('Enseignant ajouté avec succès');
      console.log(result);

      // Réinitialiser le formulaire
      handleReset();
    } catch (error) {
      console.error('Erreur lors de l’envoi :', error);
      alert('Erreur : ' + error.message);
    }
  };

  const handleReset = () => {
    setFormData({
      nom: '',
      prenom: '',
      telephone: '',
      email: '',
      dateNaissance: '',
      adresse: '',
      sexe: 'Homme',
      status: '',
    });
  };

  return (
    <div className="flex-1 p-10">
      <h2 className="text-2xl font-bold mb-6">Ajouter Enseignant</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        
        <div>
          <label htmlFor="nom" className="block font-semibold mb-1">Nom</label>
          <input id="nom" name="nom" type="text" placeholder="Entrer nom" value={formData.nom} onChange={handleChange} className="border p-2 rounded w-full" />
        </div>

        <div>
          <label htmlFor="prenom" className="block font-semibold mb-1">Prénom</label>
          <input id="prenom" name="prenom" type="text" placeholder="Entrer prénom" value={formData.prenom} onChange={handleChange} className="border p-2 rounded w-full" />
        </div>

        <div>
          <label htmlFor="telephone" className="block font-semibold mb-1">Téléphone</label>
          <input id="telephone" name="telephone" type="tel" placeholder="Téléphone" value={formData.telephone} onChange={handleChange} className="border p-2 rounded w-full" />
        </div>

        <div>
          <label htmlFor="email" className="block font-semibold mb-1">Email</label>
          <input id="email" name="email" type="email" placeholder="Email" value={formData.email} onChange={handleChange} className="border p-2 rounded w-full" />
        </div>

        <div>
          <label htmlFor="dateNaissance" className="block font-semibold mb-1">Date de naissance</label>
          <input id="dateNaissance" name="dateNaissance" type="date" value={formData.dateNaissance} onChange={handleChange} className="border p-2 rounded w-full" />
        </div>

        <div>
          <label htmlFor="adresse" className="block font-semibold mb-1">Adresse</label>
          <input id="adresse" name="adresse" type="text" placeholder="Adresse" value={formData.adresse} onChange={handleChange} className="border p-2 rounded w-full" />
        </div>

        <div>
          <label className="block font-semibold mb-1">Sexe</label>
          <div className="space-x-4">
            <label>
              <input type="radio" name="sexe" value="Homme" checked={formData.sexe === 'Homme'} onChange={handleChange} /> Homme
            </label>
            <label>
              <input type="radio" name="sexe" value="Femme" checked={formData.sexe === 'Femme'} onChange={handleChange} /> Femme
            </label>
          </div>
        </div>

        <div>
          <label className="block font-semibold mb-1">Statut</label>
          <div className="space-y-1">
            <label>
              <input type="radio" name="status" value="Permanant" checked={formData.status === 'Permanant'} onChange={handleChange} /> Permanent
            </label><br />
            <label>
              <input type="radio" name="status" value="Vacataire" checked={formData.status === 'Vacataire'} onChange={handleChange} /> Vacataire
            </label><br />
            <label>
              <input type="radio" name="status" value="DoctorantMoniteur" checked={formData.status === 'DoctorantMoniteur'} onChange={handleChange} /> Doctorant Moniteur
            </label>
          </div>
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
            Ajouter enseignant
          </Button>
        </div>
      </form>
    </div>
  );
};

export default AjouterEnseignant;
