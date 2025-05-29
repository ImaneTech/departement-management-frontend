import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Header from "../../../layouts/Header";
import Sidebar from "../../../layouts/Sidebar";
import { getEnseignantById, updateEnseignant } from "../../../services/enseignantService";

const EditEnseignant = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);
  const [enseignant, setEnseignant] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    dateNaissance: "",
    adresse: "",
    sexe: "",
    status: ""
  });

  // Fetch enseignant data
  useEffect(() => {
    const fetchEnseignant = async () => {
      try {
        setLoading(true);
        const data = await getEnseignantById(id);
        
        // Format date for the input if it exists
        if (data.dateNaissance) {
          data.dateNaissance = new Date(data.dateNaissance).toISOString().split('T')[0];
        }
        
        setEnseignant(data);
        setError(null);
      } catch (err) {
        console.error("Fetch error:", err);
        setError("Erreur lors du chargement des données");
      } finally {
        setLoading(false);
      }
    };

    if (id) {
      fetchEnseignant();
    }
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setEnseignant(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateEnseignant(id, enseignant);
      setSuccessMessage("Enseignant modifié avec succès");
      setTimeout(() => {
        navigate('/enseignant');
      }, 1500);
    } catch (err) {
      setError(err.message);
    }
  };

  // if (loading) {
  //   return (
  //     <div className="min-h-screen flex items-center justify-center">
  //       <div className="text-xl">Chargement...</div>
  //     </div>
  //   );
  // }

  // Keep your existing return statement with the form, just add the buttons at the end
  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="flex-1 p-10">
          <h2 className="text-2xl font-bold mb-6 text-gray-700">Modifier Enseignant</h2>

          {error && <div className="mb-4 p-3 bg-red-200 text-red-800 rounded">{error}</div>}
          {successMessage && <div className="mb-4 p-3 bg-green-200 text-green-800 rounded">{successMessage}</div>}

          {/* Keep your existing form structure */}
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

            {/* Add submit and cancel buttons */}
            <div className="col-span-2 flex justify-end space-x-4 pt-4">
              <button
                type="button"
                onClick={() => navigate('/enseignant')}
                className="bg-gray px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
              >
                Enregistrer les modifications
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default EditEnseignant;