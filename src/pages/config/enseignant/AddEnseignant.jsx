import React, { useState } from "react";
import { Button } from "../../../components/ui/button";
import Sidebar from "../../../layouts/Sidebar";
import Header from "../../../layouts/Header";

const AjouterEnseignant = () => {
  const [enseignants, setEnseignants] = useState([]);
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    telephone: "",
    email: "",
    dateNaissance: "",
    adresse: "",
    sexe: "Homme",
    status: "",
  });

  const token = localStorage.getItem("token");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      alert("Vous devez être connecté pour ajouter un enseignant.");
      return;
    }

    try {
      const response = await fetch("http://localhost:8080/api/enseignant", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        const data = await response.json();
        alert("Enseignant ajouté avec succès");
        console.log(data);
        handleReset();
      } else {
        const errorText = await response.text();
        throw new Error(`Erreur HTTP: ${response.status} - ${errorText}`);
      }
    } catch (error) {
      console.error("Erreur lors de l’envoi :", error);
      alert(`Erreur : ${error.message}`);
    }
  };

  const handleReset = () => {
    setFormData({
      nom: "",
      prenom: "",
      telephone: "",
      email: "",
      dateNaissance: "",
      adresse: "",
      sexe: "Homme",
      status: "",
    });
  };

  const handleDelete = async (id) => {
    // Validate id exists
    if (!id) {
      console.error('ID manquant');
      alert('Erreur: ID de l\'enseignant manquant');
      return;
    }

    // Confirm deletion
    if (!window.confirm("Êtes-vous sûr de vouloir supprimer cet enseignant ?")) {
      return;
    }

    try {
      // Get token
      const token = localStorage.getItem('token');
      if (!token) {
        alert('Session expirée. Veuillez vous reconnecter.');
        // Optionally redirect to login
        return;
      }

      const response = await fetch(`http://localhost:8080/api/enseignant/${id}`, {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
      });

      if (response.status === 401) {
        alert('Session expirée. Veuillez vous reconnecter.');
        // Optionally redirect to login
        return;
      }

      if (!response.ok) {
        const errorText = await response.text();
        throw new Error(errorText || "Erreur lors de la suppression");
      }

      // Update UI after successful deletion
      setEnseignants((prev) => prev.filter((e) => e.id !== id));
      alert('Enseignant supprimé avec succès');

    } catch (error) {
      console.error('Delete error:', error);
      alert(error.message || "Échec de la suppression");
    }
  };

  return (
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
     <div className="flex-1 p-10">
         <h2 className="text-2xl font-bold mb-6 text-gray-700">Ajouter Enseignant</h2>
          <form
            onSubmit={handleSubmit}
            className="grid grid-cols-1 sm:grid-cols-2 gap-6"
          >
            <div>
              <label htmlFor="nom" className="block font-semibold mb-1">
                Nom
              </label>
              <input
                id="nom"
                name="nom"
                type="text"
                placeholder="Entrer nom"
                value={formData.nom}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                required
              />
            </div>

            <div>
              <label htmlFor="prenom" className="block font-semibold mb-1">
                Prénom
              </label>
              <input
                id="prenom"
                name="prenom"
                type="text"
                placeholder="Entrer prénom"
                value={formData.prenom}
                onChange={handleChange}
                className="border p-2 rounded w-full"
                required
              />
            </div>

            <div>
              <label htmlFor="telephone" className="block font-semibold mb-1">
                Téléphone
              </label>
              <input
                id="telephone"
                name="telephone"
                type="tel"
                placeholder="Téléphone"
                value={formData.telephone}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            </div>

            <div>
              <label htmlFor="email" className="block font-semibold mb-1">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                placeholder="Email"
                value={formData.email}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            </div>

            <div>
              <label
                htmlFor="dateNaissance"
                className="block font-semibold mb-1"
              >
                Date de naissance
              </label>
              <input
                id="dateNaissance"
                name="dateNaissance"
                type="date"
                value={formData.dateNaissance}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            </div>

            <div>
              <label htmlFor="adresse" className="block font-semibold mb-1">
                Adresse
              </label>
              <input
                id="adresse"
                name="adresse"
                type="text"
                placeholder="Adresse"
                value={formData.adresse}
                onChange={handleChange}
                className="border p-2 rounded w-full"
              />
            </div>

            <div>
              <label className="block font-semibold mb-1">Sexe</label>
              <div className="space-x-4">
                <label>
                  <input
                    type="radio"
                    name="sexe"
                    value="Homme"
                    checked={formData.sexe === "Homme"}
                    onChange={handleChange}
                  />{" "}
                  Homme
                </label>
                <label>
                  <input
                    type="radio"
                    name="sexe"
                    value="Femme"
                    checked={formData.sexe === "Femme"}
                    onChange={handleChange}
                  />{" "}
                  Femme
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
                    value="Permanant"
                    checked={formData.status === "Permanant"}
                    onChange={handleChange}
                  />{" "}
                  Permanent
                </label>
                <br />
                <label>
                  <input
                    type="radio"
                    name="status"
                    value="Vacataire"
                    checked={formData.status === "Vacataire"}
                    onChange={handleChange}
                  />{" "}
                  Vacataire
                </label>
                <br />
                <label>
                  <input
                    type="radio"
                    name="status"
                    value="DoctorantMoniteur"
                    checked={formData.status === "DoctorantMoniteur"}
                    onChange={handleChange}
                  />{" "}
                  Doctorant Moniteur
                </label>
              </div>
            </div>

            <div className="col-span-2 flex justify-end space-x-4 mt-4">
              <button
                type="button"
                onClick={handleReset}
                className="px-6 py-2 rounded-md bg-gray-300 text-gray-700 hover:bg-gray-400 transition"
              >
                Annuler
              </button>

              <Button type="submit">Ajouter enseignant</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default AjouterEnseignant;
