import React, { useState, useEffect } from 'react';
import Sidebar from '../../layouts/Sidebar';
import Header from '../../layouts/Header';

const GenererGroupesLocal = () => {
  const token = localStorage.getItem('token');

  const [filieres, setFilieres] = useState([]);
  const [modules, setModules] = useState([]);
  const [enseignants, setEnseignants] = useState([]);

  const [selectedFiliere, setSelectedFiliere] = useState('');
  const [selectedSession, setSelectedSession] = useState('');
  const [selectedModule, setSelectedModule] = useState('');
  const [selectedCoordinateur, setSelectedCoordinateur] = useState('');
  const [selectedEnseignant, setSelectedEnseignant] = useState('');

  const [groupesTD, setGroupesTD] = useState(1);
  const [groupesTP, setGroupesTP] = useState(1);
  const [generatedGroupes, setGeneratedGroupes] = useState([]);
  const [groupesSelectionnes, setGroupesSelectionnes] = useState([]);
  const [affectations, setAffectations] = useState([]);
  const [message, setMessage] = useState('');
  const [showGroupesDropdown, setShowGroupesDropdown] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [filieresRes, modulesRes, enseignantsRes] = await Promise.all([
          fetch('http://localhost:8080/api/filieres'),
          fetch('http://localhost:8080/api/modules', {
            headers: { Authorization: `Bearer ${token}` },
          }),
          fetch('http://localhost:8080/api/enseignant', {
            headers: { Authorization: `Bearer ${token}` },
          }),
        ]);

        const filieresData = await filieresRes.json();
        const modulesData = await modulesRes.json();
        const enseignantsData = await enseignantsRes.json();

        setFilieres(filieresData);
        setModules(modulesData);
        setEnseignants(
          enseignantsData.map((e) => ({
            id: e.idEnseignent,
            nom: `Pr. ${e.nom} ${e.prenom}`,
          }))
        );
      } catch (error) {
        console.error('Erreur de chargement:', error);
        setMessage('Erreur lors du chargement des données.');
      }
    };

    fetchData();
  }, [token]);

  const handleGenerer = () => {
    const groupes = [];
    for (let i = 1; i <= groupesTD; i++) groupes.push(`GrTD${i}`);
    for (let i = 1; i <= groupesTP; i++) groupes.push(`GrTP${i}`);
    for (let i = 1; i <= groupesTP; i++) groupes.push(`Gr-Sortie${i}`);
    setGeneratedGroupes(groupes);
    setGroupesSelectionnes([]);
  };

  const toggleGroupeSelection = (groupe) => {
    setGroupesSelectionnes((prev) =>
      prev.includes(groupe)
        ? prev.filter((g) => g !== groupe)
        : [...prev, groupe]
    );
  };

  const calculerTotalHeures = (enseignantNom) => {
    const module = modules.find((m) => String(m.idModule) === selectedModule);
    if (!module) return '0h';

    const groupesEns = affectations.filter((a) => a.enseignant === enseignantNom);
    const nbTD = groupesEns.filter((g) => g.groupe.startsWith('GrTD')).length;
    const nbTP = groupesEns.filter((g) => g.groupe.startsWith('GrTP')).length;
    const nbSortie = groupesEns.filter((g) => g.groupe.startsWith('Gr-Sortie')).length;

    const nbHeuresTD = module.heuresTD || 0;
    const nbHeuresTP = module.heuresTP || 0;
    const nbHeuresSortie = module.nbrHeurSortie || 0;
    const nbHeuresCours = module.heuresCours || 0;

    let total = nbTD * nbHeuresTD + nbTP * nbHeuresTP + nbSortie * nbHeuresSortie;
    if (enseignantNom === (enseignants.find((e) => String(e.id) === selectedCoordinateur)?.nom || '')) {
      total += nbHeuresCours;
    }

    return {
      total: total + 'h',
      td: nbTD * nbHeuresTD + 'h',
      tp: nbTP * nbHeuresTP + 'h',
      sortie: nbSortie * nbHeuresSortie + 'h',
    };
  };

  const handleAffecter = (e) => {
    e.preventDefault();
    if (groupesSelectionnes.length === 0 || !selectedEnseignant) return;

    const enseignantNom = enseignants.find((e) => String(e.id) === selectedEnseignant)?.nom || selectedEnseignant;
    const coordinateurNom = enseignants.find((e) => String(e.id) === selectedCoordinateur)?.nom || '';

    const newAffectations = groupesSelectionnes.map((groupe) => ({
      groupe,
      enseignant: enseignantNom,
      coordinateur: coordinateurNom,
      totalHeures: '0h',
    }));

    setAffectations([...affectations, ...newAffectations]);
    setGroupesSelectionnes([]);
    setSelectedEnseignant('');
  };

  const handleEnregistrer = async () => {
    if (Object.keys(affectationsParEnseignant).length === 0) {
      setSaveMessage('Aucune affectation à enregistrer.');
      return;
    }

    const module = modules.find((m) => String(m.idModule) === selectedModule);
    if (!module) {
      setSaveMessage("Module invalide.");
      return;
    }

    const chargesPayload = Object.entries(affectationsParEnseignant).map(
      ([enseignant, data]) => {
        const nbTD = data.groupes.filter((g) => g.startsWith('GrTD')).length;
        const nbTP = data.groupes.filter((g) => g.startsWith('GrTP')).length;
        const nbSortie = data.groupes.filter((g) => g.startsWith('Gr-Sortie')).length;

        const heuresTD = (module.heuresTD || 0) * nbTD;
        const heuresTP = (module.heuresTP || 0) * nbTP;
        const heuresSortie = (module.nbrHeurSortie || 0) * nbSortie;
        const heuresCours = data.coordinateur === enseignant ? (module.heuresCours || 0) : 0;

        return {
          enseignant,
          coordinateur: data.coordinateur,
          nbr_de_groupe_td: nbTD,
          nbr_de_groupe_tp: nbTP,
          nbr_de_groupe_sortie: nbSortie,
          totale_heur_td: heuresTD,
          totale_heur_tp: heuresTP,
          totale_heur_sortie: heuresSortie,
          totalHeures: heuresTD + heuresTP + heuresSortie + heuresCours,
          module: { idModule: Number(selectedModule) },
        };
      }
    );

    try {
      const response = await fetch('http://localhost:8080/api/charges', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(chargesPayload),
      });

      if (!response.ok) throw new Error("Erreur lors de l'enregistrement");

      await response.json();
      setSaveMessage("✅ Affectations enregistrées avec succès !");
      setAffectations([]);
      setGroupesSelectionnes([]);
      setSelectedEnseignant('');
      setSelectedCoordinateur('');
    } catch (error) {
      console.error(error);
      setSaveMessage("❌ Erreur lors de l'enregistrement des affectations.");
    }
  };

  const affectationsParEnseignant = affectations.reduce((acc, curr) => {
    if (!acc[curr.enseignant]) {
      acc[curr.enseignant] = { groupes: [], coordinateur: curr.coordinateur };
    }
    acc[curr.enseignant].groupes.push(curr.groupe);
    return acc;
  }, {});

  return (
    <div className="min-h-screen flex bg-gray-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
        <main className="flex-1 overflow-auto p-8">
          {/* ... (interface inchangée) ... */}
           <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
            Générer et Affecter les Groupes
          </h2>

          <div className="bg-white p-6 rounded shadow mb-8 space-y-4">
            <div>
              <label className="block mb-1 font-semibold text-gray-700">Filière</label>
              <select
                value={selectedFiliere}
                onChange={(e) => setSelectedFiliere(e.target.value)}
                className="w-full p-2 border rounded"
              >
                <option value="">-- Choisir une filière --</option>
                {filieres.map((filiere) => (
                  <option key={filiere.id} value={filiere.id}>
                    {filiere.nom}
                  </option>
                ))}
              </select>
            </div>

            {/* 🆕 Liste déroulante Session */}
            <div>
              <label className="block mb-1 font-semibold text-gray-700">Session</label>
              <select
                value={selectedSession}
                onChange={(e) => setSelectedSession(e.target.value)}
                className="w-full p-2 border rounded"
              >
                <option value="">-- Choisir une session --</option>
                <option value="Printemps">Printemps</option>
                <option value="Automne">Automne</option>
              </select>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block mb-1 font-semibold">Nombre de groupes TD</label>
                <input
                  type="number"
                  min="1"
                  value={groupesTD}
                  onChange={(e) => setGroupesTD(Number(e.target.value))}
                  className="w-full p-2 border rounded"
                />
              </div>
              <div>
                <label className="block mb-1 font-semibold">Nombre de groupes TP</label>
                <input
                  type="number"
                  min="1"
                  value={groupesTP}
                  onChange={(e) => setGroupesTP(Number(e.target.value))}
                  className="w-full p-2 border rounded"
                />
              </div>
            </div>

            <div className="flex justify-end">
              <button
                onClick={handleGenerer}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
              >
                Générer les Groupes
              </button>
            </div>
          </div>

         

          {generatedGroupes.length > 0 && (
            <form
              onSubmit={handleAffecter}
              className="bg-white p-6 rounded shadow space-y-6"
            >
              <div>
                <label className="block mb-1 font-semibold">Module</label>
                <select
                  value={selectedModule}
                  onChange={(e) => setSelectedModule(e.target.value)}
                  className="w-full p-2 border rounded"
                  required
                >
                  <option value="">-- Choisir un module --</option>
                  {modules.map((mod) => (
                    <option key={mod.idModule} value={mod.idModule}>
                      {mod.nom || mod.intitule}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block mb-1 font-semibold">Coordinateur</label>
                <select
                  value={selectedCoordinateur}
                  onChange={(e) => setSelectedCoordinateur(e.target.value)}
                  className="w-full p-2 border rounded"
                >
                  <option value="">-- Choisir un coordinateur --</option>
                  {enseignants.map((ens) => (
                    <option key={ens.id} value={ens.id}>
                      {ens.nom}
                    </option>
                  ))}
                </select>
              </div>

              <div className="relative">
                <label className="block mb-1 font-semibold">Groupes</label>
                <div
                  onClick={() => setShowGroupesDropdown(!showGroupesDropdown)}
                  className="cursor-pointer bg-gray-100 border border-gray-300 p-2 rounded"
                >
                  {groupesSelectionnes.length > 0
                    ? `${groupesSelectionnes.length} groupe(s) sélectionné(s)`
                    : 'Sélectionner les groupes'}
                </div>

                {showGroupesDropdown && (
                  <div className="absolute z-10 bg-white border mt-1 w-full rounded shadow max-h-48 overflow-y-auto">
                    {generatedGroupes.map((groupe) => {
                      const dejaAffecte = affectations.some((aff) => aff.groupe === groupe);
                      return (
                        <label
                          key={groupe}
                          className={`flex items-center p-2 hover:bg-gray-100 ${
                            dejaAffecte ? 'bg-gray-200 cursor-not-allowed text-gray-500' : ''
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={groupesSelectionnes.includes(groupe) || dejaAffecte}
                            disabled={dejaAffecte}
                            onChange={() => toggleGroupeSelection(groupe)}
                            className="mr-2 accent-blue-600"
                          />
                          {groupe}
                          {dejaAffecte && (
                            <span className="ml-2 text-sm italic text-gray-500">
                              (déjà affecté)
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>
                )}
              </div>

              <div>
                <label className="block mb-1 font-semibold">Enseignant</label>
                <select
                  value={selectedEnseignant}
                  onChange={(e) => setSelectedEnseignant(e.target.value)}
                  className="w-full p-2 border rounded"
                  required
                >
                  <option value="">-- Choisir un enseignant --</option>
                  {enseignants.map((ens) => (
                    <option key={ens.id} value={ens.id}>
                      {ens.nom}
                    </option>
                  ))}
                </select>
              </div>

              <div className="flex justify-end">
                <button
                  type="submit"
                  className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                  Affecter
                </button>
              </div>
            </form>
          )}

          {/* Table et bouton d'enregistrement */}
          {Object.keys(affectationsParEnseignant).length > 0 && (
            <>
              {/* ... tableau des affectations ... */}

               <div className="bg-white p-6 rounded shadow mt-8">
                <h3 className="text-xl font-bold mb-4">Affectations</h3>
                <table className="w-full table-auto border">
                 <thead className="bg-gray-100">
  <tr>
    <th className="border px-4 py-2 text-left">Enseignant</th>
    <th className="border px-4 py-2 text-left">Groupes</th>
    <th className="border px-4 py-2 text-center">Coordinateur</th>
    <th className="border px-4 py-2 text-center">Heures TD</th>
    <th className="border px-4 py-2 text-center">Heures TP</th>
    <th className="border px-4 py-2 text-center">Heures Sortie</th>
        <th className="border px-4 py-2 text-center">Total</th>

  </tr>
</thead>
<tbody>
  {Object.entries(affectationsParEnseignant).map(([enseignant, data], i) => {
    const heures = calculerTotalHeures(enseignant);
    return (
      <tr key={i}>
        <td className="border px-4 py-2">{enseignant}</td>
        <td className="border px-4 py-2 whitespace-pre-line">
          {data.groupes.join('\n')}
        </td>
        <td className="border px-4 py-2 text-center">
          <input
            type="checkbox"
            checked={data.coordinateur === enseignant}
            readOnly
            className="form-checkbox text-blue-600"
          />
        </td>
        <td className="border px-4 py-2 text-center">{heures.td}</td>
        <td className="border px-4 py-2 text-center">{heures.tp}</td>
        <td className="border px-4 py-2 text-center">{heures.sortie}</td>
                <td className="border px-4 py-2 text-center">{heures.total}</td>

      </tr>
    );
  })}
</tbody>

                </table>
              </div>

              <div className="flex justify-end mt-4">
                <button
                  onClick={handleEnregistrer}
                  className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                >
                  Enregistrer
                </button>
              </div>

              {saveMessage && (
                <p className="mt-2 text-center text-sm font-medium text-green-700">
                  {saveMessage}
                </p>
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
};

export default GenererGroupesLocal;
