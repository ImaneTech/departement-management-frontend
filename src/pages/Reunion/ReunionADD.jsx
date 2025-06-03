import React, { useState } from "react";
import Sidebar from "../../layouts/Sidebar";
import Header from "../../layouts/Header";

const FormulaireReunion = () => {
  const [date, setDate] = useState("");
  const [intitule, setIntitule] = useState("");
  const [lieu, setLieu] = useState("");
  const [type, setType] = useState("");
  const [heure, setHeure] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const reunionData = {
      sujet: intitule,
      date: date,
      lieu: lieu,
      heure: heure,
      type: type,
      categorie: "ReunionInvitee", // ✅ ajout ici
    };

    const token = localStorage.getItem("access_token");

    try {
      const response = await fetch("http://localhost:8080/api/reunions", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(reunionData),
      });

      if (response.ok) {
        alert("Réunion enregistrée avec succès !");
        // Réinitialisation des champs
        setDate("");
        setIntitule("");
        setLieu("");
        setType("");
        setHeure("");
      } else {
        console.error("Erreur lors de l'enregistrement");
        alert("Une erreur s'est produite lors de l'enregistrement.");
      }
    } catch (error) {
      console.error("Erreur réseau :", error);
      alert("Erreur de connexion au serveur.");
    }
  };

  
  return (
<<<<<<< HEAD
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <div className="flex-1 flex items-center justify-center">
          <form
            onSubmit={handleSubmit}
            className="w-full max-w-2xl bg-gray-100 p-10 rounded-xl shadow-lg"
=======
     <div className="min-h-screen flex">

      <div className="flex-1 flex items-center justify-center">
        <form
          onSubmit={handleSubmit}
          className="w-full max-w-2xl bg-gray-100 p-10 rounded-xl shadow-lg"
        >
          <h2 className="text-3xl font-bold mb-8 text-center text-blue-800">
            Ajouter une réunion reçue par email
          </h2>

          {/* Intitulé de la réunion */}
          <div className="mb-6">
            <label className="block text-gray-700 text-lg mb-2">
              Intitulé de la réunion :
            </label>
            <input
              type="text"
              value={intitule}
              onChange={(e) => setIntitule(e.target.value)}
              className="w-full p-3 border rounded-lg text-lg"
              required
            />
          </div>

          {/* Date de la réunion */}
          <div className="mb-6">
            <label className="block text-gray-700 text-lg mb-2">Date :</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full p-3 border rounded-lg text-lg"
              required
            />
          </div>

          {/* Heure de la réunion */}
          <div className="mb-6">
            <label className="block text-gray-700 text-lg mb-2">Heure :</label>
            <input
              type="time"
              value={heure}
              onChange={(e) => setHeure(e.target.value)}
              className="w-full p-3 border rounded-lg text-lg"
              required
            />
          </div>

          {/* Lieu de la réunion */}
          <div className="mb-6">
            <label className="block text-gray-700 text-lg mb-2">
              Lieu de la réunion :
            </label>
            <input
              type="text"
              value={lieu}
              onChange={(e) => setLieu(e.target.value)}
              className="w-full p-3 border rounded-lg text-lg"
              required
            />
          </div>

          {/* Type de réunion */}
          <div className="mb-8">
            <label className="block text-gray-700 text-lg mb-2">
              Type de réunion :
            </label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value)}
              className="w-full p-3 border rounded-lg text-lg"
              required
            >
              <option value="" disabled>
                Sélectionner un type
              </option>
              <option value="commissionScientifique">
                Réunion de commission scientifique
              </option>
              <option value="commissionPedagogique">
                Réunion de commission pédagogique
              </option>
              <option value="commissionFinanciere">
                Réunion de commission financière
              </option>
              <option value="commissionParascolaire">
                Réunion de Commission parascolaire
              </option>
              <option value="ConseilUniversite">
                Réunion de Conseil d'université
              </option>
              <option value="ConseilEtablissement">
                Réunion de Conseil d'établissement
              </option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-lg text-lg"
>>>>>>> 136402681022ea0eb026fe0a3edf742445b77efc
          >
            <h2 className="text-3xl font-bold mb-8 text-center text-blue-800">
              Ajouter une réunion reçue par email
            </h2>

            {/* Intitulé */}
            <div className="mb-6">
              <label className="block text-gray-700 text-lg mb-2">
                Intitulé de la réunion :
              </label>
              <input
                type="text"
                value={intitule}
                onChange={(e) => setIntitule(e.target.value)}
                className="w-full p-3 border rounded-lg text-lg"
                required
              />
            </div>

            {/* Date */}
            <div className="mb-6">
              <label className="block text-gray-700 text-lg mb-2">Date :</label>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                className="w-full p-3 border rounded-lg text-lg"
                required
              />
            </div>

            {/* Heure */}
            <div className="mb-6">
              <label className="block text-gray-700 text-lg mb-2">Heure :</label>
              <input
                type="time"
                value={heure}
                onChange={(e) => setHeure(e.target.value)}
                className="w-full p-3 border rounded-lg text-lg"
                required
              />
            </div>

            {/* Lieu */}
            <div className="mb-6">
              <label className="block text-gray-700 text-lg mb-2">
                Lieu de la réunion :
              </label>
              <input
                type="text"
                value={lieu}
                onChange={(e) => setLieu(e.target.value)}
                className="w-full p-3 border rounded-lg text-lg"
                required
              />
            </div>

            {/* Type */}
            <div className="mb-8">
              <label className="block text-gray-700 text-lg mb-2">
                Type de réunion :
              </label>
              <select
                value={type}
                onChange={(e) => setType(e.target.value)}
                className="w-full p-3 border rounded-lg text-lg"
                required
              >
                <option value="" disabled>
                  Sélectionner un type
                </option>
                <option value="commissionScientifique">
                  Réunion de commission scientifique
                </option>
                <option value="commissionPedagogique">
                  Réunion de commission pédagogique
                </option>
                <option value="commissionFinanciere">
                  Réunion de commission financière
                </option>
                <option value="commissionParascolaire">
                  Réunion de Commission parascolaire
                </option>
                <option value="ConseilUniversite">
                  Réunion de Conseil d'université
                </option>
                <option value="ConseilEtablissement">
                  Réunion de Conseil d’établissement
                </option>
              </select>
            </div>

            <button
              type="submit"
              className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-lg text-lg"
            >
              Enregistrer
            </button>
          </form>
        </div>
      </div>
    </div>
<<<<<<< HEAD
=======

>>>>>>> 136402681022ea0eb026fe0a3edf742445b77efc
  );
};

export default FormulaireReunion;
