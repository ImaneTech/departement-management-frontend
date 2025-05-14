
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
    status: '', // modifié: string au lieu d'un tableau
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    if (name === 'status') {
      // pour radio status
      setFormData((prev) => ({ ...prev, status: value }));
    } else if (type === 'checkbox') {
      // non utilisé ici, mais garde au cas où
      setFormData((prev) => {
        const newStatus = checked
          ? [...prev.status, value]
          : prev.status.filter((s) => s !== value);
        return { ...prev, status: newStatus };
      });
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // empêche le rechargement de la page

    try {
      // Envoie des données du formulaire au backend via fetch
      const response = await fetch('http://localhost:8080/enseignent', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json', // On spécifie que les données envoyées sont en JSON
        },
        body: JSON.stringify(formData), // On convertit les données en JSON
      });

      if (!response.ok) {
        const message = await response.text();
        throw new Error(message);
      }

      const result = await response.json();
      alert('Enseignant ajouté avec succès');
      console.log(result);

      // Réinitialiser le formulaire (optionnel)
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
    } catch (error) {
      console.error('Erreur lors de l’envoi :', error);
      alert('Erreur : ' + error.message);
    }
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
              <input type="radio" name="sexe" value="Homme" checked={formData.sexe === 'Homme'} onChange={handleChange} />
              {' '}Homme
            </label>
            <label>
              <input type="radio" name="sexe" value="Femme" checked={formData.sexe === 'Femme'} onChange={handleChange} />
              {' '}Femme
            </label>
          </div>
        </div>

        <div>
          <label className="block font-semibold mb-1">Statut</label>
          <div className="space-y-1">
            <label>
              <input
                type="radio"
                name="status"
                value="Permanent"
                checked={formData.status === 'Permanent'}
                onChange={handleChange}
              /> Permanent
            </label><br />
            <label>
              <input
                type="radio"
                name="status"
                value="Vacataire"
                checked={formData.status === 'Vacataire'}
                onChange={handleChange}
              /> Vacataire
            </label><br />
            <label>
              <input
                type="radio"
                name="status"
                value="Doctorant Moniteur"
                checked={formData.status === 'Doctorant Moniteur'}
                onChange={handleChange}
              /> Doctorant Moniteur
            </label>
          </div>
        </div>

        <div className="col-span-2 flex justify-end space-x-4 mt-4">
          <Button variant="outline" type="button">Annuler</Button>
          <Button type="submit">Ajouter enseignant</Button>
        </div>
      </form>
    </div>
  );
};

export default AjouterEnseignant;

