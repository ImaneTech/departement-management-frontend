import React, { useState, useEffect } from "react";
import { getAllEnseignants, createEnseignant, deleteEnseignant } from "../../../services/enseignantService";
import { Button } from "../../../components/ui/button";
import Sidebar from "../../../layouts/Sidebar";
import Header from "../../../layouts/Header";
import { useNavigate } from "react-router-dom";

const AjouterEnseignant = () => {
  const navigate = useNavigate();
    const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [loading, setLoading] = useState(false);
    const token = localStorage.getItem('access_token');
  const [enseignant, setEnseignant] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
    dateNaissance: "",
    adresse: "",
    sexe: "Homme",
    status: "",
  });

 

  const handleChange = (e) => {
    setEnseignant({ ...enseignant, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSuccessMessage(null);
    setLoading(true); // Changed from loading(true) to setLoading(true)

    if (!token) {
      alert("Vous devez être connecté pour ajouter un Enseignant.");
      return;
    }

    if (enseignant.email && !/\S+@\S+\.\S+/.test(enseignant.email)) {
      setError("Email invalide.");
      setLoading(false); // Add this to ensure loading is set to false
      return;
    }

    try {
      await createEnseignant(enseignant);
      setSuccessMessage("Enseignant ajouté avec succès");
      handleReset();
    } catch (err) {
      setError(`Erreur lors de l'ajout : ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

 
  const handleReset = () => {
    navigate('/enseignant');
  };

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="flex-1 p-10">
      <h2 className="text-2xl font-bold mb-6 text-gray-700">Ajouter Enseignant</h2>

          {error && <div className="mb-4 p-3 bg-red-200 text-red-800 rounded">{error}</div>}
          {successMessage && <div className="mb-4 p-3 bg-green-200 text-green-800 rounded">{successMessage}</div>}

          <form onSubmit={handleSubmit} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        
        <div>
          <label htmlFor="nom" className="block font-semibold mb-1">Nom</label>
          <input id="nom" name="nom" type="text" placeholder="Entrer nom" value={enseignant.nom} onChange={handleChange} className="border p-2 rounded w-full" />
        </div>

        <div>
          <label htmlFor="prenom" className="block font-semibold mb-1">Prénom</label>
          <input id="prenom" name="prenom" type="text" placeholder="Entrer prénom" value={enseignant.prenom} onChange={handleChange} className="border p-2 rounded w-full" />
        </div>

        <div>
          <label htmlFor="telephone" className="block font-semibold mb-1">Téléphone</label>
          <input id="telephone" name="telephone" type="tel" placeholder="Téléphone" value={enseignant.telephone} onChange={handleChange} className="border p-2 rounded w-full" />
        </div>

        <div>
          <label htmlFor="email" className="block font-semibold mb-1">Email</label>
          <input id="email" name="email" type="email" placeholder="Email" value={enseignant.email} onChange={handleChange} className="border p-2 rounded w-full" />
        </div>

        <div>
          <label htmlFor="dateNaissance" className="block font-semibold mb-1">Date de naissance</label>
          <input id="dateNaissance" name="dateNaissance" type="date" value={enseignant.dateNaissance} onChange={handleChange} className="border p-2 rounded w-full" />
        </div>

        <div>
          <label htmlFor="adresse" className="block font-semibold mb-1">Adresse</label>
          <input id="adresse" name="adresse" type="text" placeholder="Adresse" value={enseignant.adresse} onChange={handleChange} className="border p-2 rounded w-full" />
        </div>

        <div>
          <label className="block font-semibold mb-1">Sexe</label>
          <div className="space-x-4">
            <label>
              <input type="radio" name="sexe" value="Homme" checked={enseignant.sexe === 'Homme'} onChange={handleChange} />
              {' '}Homme
            </label>
            <label>
              <input type="radio" name="sexe" value="Femme" checked={enseignant.sexe === 'Femme'} onChange={handleChange} />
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
                checked={enseignant.status === 'Permanent'}
                onChange={handleChange}
              /> Permanent
            </label><br />
            <label>
              <input
                type="radio"
                name="status"
                value="Vacataire"
                checked={enseignant.status === 'Vacataire'}
                onChange={handleChange}
              /> Vacataire
            </label><br />
            <label>
              <input
                type="radio"
                name="status"
                value="Doctorant Moniteur"
                checked={enseignant.status === 'Doctorant Moniteur'}
                onChange={handleChange}
              /> Doctorant Moniteur
            </label>
          </div>
        </div>

        <div className="col-span-2 flex justify-end space-x-4 pt-4">
              <button
                type="button"
                onClick={handleReset}
                className="bg-gray px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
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
       </div>
  );
};

export default AjouterEnseignant;