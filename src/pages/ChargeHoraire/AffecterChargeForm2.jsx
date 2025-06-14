import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ArrowLeft } from "lucide-react";
import Select from 'react-select';
import {
  fetchModules,
  fetchEnseignants,
  saveCharges,
  checkModuleAffectation
} from '../../services/chargeService';
import Toast from '../../components/Toast';
import PopupMessage from '../../components/PopupMessage';

const GenererGroupesPage2New = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const token = localStorage.getItem('access_token');

  // Extract selectedSemester from location.state
  const {
    generatedGroupes = [],
    selectedFiliere,
    selectedSession,
    selectedProgramme,
    selectedSemester,
    nbr_de_groupe_td,
    nbr_de_groupe_tp
  } = location.state || {};

  // Debug: log state received from navigation
  // console.log('Received state from navigation:', location.state);
  useEffect(() => {
    if (!generatedGroupes?.length) {
      navigate('/affectation/modules');
    }
  }, []);

  const [filieres, setFilieres] = useState([]);
  const [modules, setModules] = useState([]);
  const [enseignants, setEnseignants] = useState([]);
  const [selectedModule, setSelectedModule] = useState('');
  const [selectedCoordinateur, setSelectedCoordinateur] = useState('');
  const [selectedEnseignant, setSelectedEnseignant] = useState('');
  const [groupesSelectionnes, setGroupesSelectionnes] = useState([]);
  const [affectations, setAffectations] = useState([]);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });
  const [isModuleAffected, setIsModuleAffected] = useState(false);

  const moduleOptions = modules.map((mod) => ({
    value: mod.idModule,
    label: mod.nom || mod.intitule,
  }));

  const enseignantOptions = enseignants.map((ens) => ({
    value: ens.id,
    label: ens.nom,
  }));

  const selectedModuleOption = moduleOptions.find(opt => opt.value === selectedModule) || null;
  const selectedCoordinateurOption = enseignantOptions.find(opt => opt.value === selectedCoordinateur) || null;
  const selectedEnseignantOption = enseignantOptions.find(opt => opt.value === selectedEnseignant) || null;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [modulesData, enseignantsData] = await Promise.all([
          fetchModules(token),
          fetchEnseignants(token),
        ]);
        setModules(modulesData);
        setEnseignants(
          enseignantsData.map((e) => ({
            id: e.idEnseignent,
            nom: `Pr. ${e.nom} ${e.prenom}`,
          }))
        );
      } catch (error) {
        setToast({ open: true, type: 'error', message: 'Erreur lors du chargement des modules ou enseignants.' });
      }
    };
    fetchData();
  }, [token]);

  // Vérifier si le module est déjà affecté dans la session
  useEffect(() => {
    const checkModule = async () => {
      if (selectedModule && selectedSession && selectedFiliere?.id) {
        try {
          const isAffected = await checkModuleAffectation(token, {
            moduleId: selectedModule,
            session: selectedSession,
            filiereId: selectedFiliere.id
          });
          setIsModuleAffected(isAffected);
          if (isAffected) {
            setToast({
              open: true,
              type: 'error',
              message: 'Ce module a déjà été affecté dans cette session pour cette filière.'
            });
            setSelectedModule('');
          }
        } catch (error) {
          console.error('Erreur lors de la vérification du module:', error);
        }
      }
    };
    checkModule();
  }, [selectedModule, selectedSession, selectedFiliere?.id, token]);

  const toggleGroupeSelection = (groupe) => {
    setGroupesSelectionnes((prev) =>
      prev.includes(groupe)
        ? prev.filter((g) => g !== groupe)
        : [...prev, groupe]
    );
  };

  const calculerTotalHeures = (enseignantNom) => {
    const module = modules.find((m) => String(m.idModule) === String(selectedModule));
    if (!module) {
      return { total: '0h', td: '0h', tp: '0h', sortie: '0h' };
    }
    const groupesEns = affectations.filter((a) => a.enseignant === enseignantNom);
    const nbTD = groupesEns.filter((g) => g.groupe.startsWith('Groupe-TD')).length;
    const nbTP = groupesEns.filter((g) => g.groupe.startsWith('Groupe-TP')).length;
    const nbSortie = groupesEns.filter((g) => g.groupe.startsWith('Groupe-Sortie')).length;
    
    // Vérifier si l'enseignant est le coordinateur
    const isCoordinateur = enseignantNom === (enseignants.find((e) => String(e.id) === String(selectedCoordinateur))?.nom || '');
    
    // Les heures CM sont à 0 si l'enseignant n'est pas coordinateur
    const nbHeuresCM = isCoordinateur ? Number(module.heuresCours || 0) : 0;
    const nbHeuresTD = Number(module.heuresTD || 0);
    const nbHeuresTP = Number(module.heuresTP || 0);
    const nbHeuresSortie = Number(module.NbrheurSortie || 0);
    
    let total = nbTD * nbHeuresTD + nbTP * nbHeuresTP + nbSortie * nbHeuresSortie;
    if (isCoordinateur) {
      total += nbHeuresCM;
    }
    
    return {
      total: total + 'h',
      cm: nbHeuresCM + 'h',
      td: nbTD * nbHeuresTD + 'h',
      tp: nbTP * nbHeuresTP + 'h',
      sortie: nbSortie * nbHeuresSortie + 'h',
    };
  };

  const handleAffecter = (e) => {
    e.preventDefault();
    if (groupesSelectionnes.length === 0 || !selectedEnseignant) {
      setToast({ open: true, type: 'error', message: 'Veuillez sélectionner au moins un groupe et un enseignant.' });
      return;
    }
    if (isModuleAffected) {
      setToast({ open: true, type: 'error', message: 'Ce module a déjà été affecté dans cette session.' });
      return;
    }
    const enseignantNom = enseignants.find((e) => String(e.id) === String(selectedEnseignant))?.nom || selectedEnseignant;
    const coordinateurNom = enseignants.find((e) => String(e.id) === String(selectedCoordinateur))?.nom || '';
    const newAffectations = groupesSelectionnes.map((groupe) => ({
      groupe,
      enseignant: enseignantNom,
      enseignantId: selectedEnseignant,
      coordinateur: coordinateurNom,
      coordinateurId: selectedCoordinateur,
      totalHeures: '0h',
    }));
    setAffectations([...affectations, ...newAffectations]);
    setGroupesSelectionnes([]);
    setSelectedEnseignant('');
  };

  const affectationsParEnseignant = affectations.reduce((acc, curr) => {
    if (!acc[curr.enseignant]) {
      acc[curr.enseignant] = {
        groupes: [],
        coordinateur: curr.coordinateur,
        enseignantId: curr.enseignantId,
        coordinateurId: curr.coordinateurId
      };
    }
    acc[curr.enseignant].groupes.push(curr.groupe);
    return acc;
  }, {});

  const handleEnregistrer = async () => {
    if (Object.keys(affectationsParEnseignant).length === 0) {
      setToast({ open: true, type: 'error', message: 'Aucune affectation à enregistrer.' });
      return;
    }
    if (!selectedModule) {
      setToast({ open: true, type: 'error', message: 'Veuillez sélectionner un module.' });
      return;
    }
    if (isModuleAffected) {
      setToast({ open: true, type: 'error', message: 'Ce module a déjà été affecté dans cette session.' });
      return;
    }
    const module = modules.find((m) => String(m.idModule) === String(selectedModule));
    if (!module) {
      setToast({ open: true, type: 'error', message: 'Module invalide. Veuillez sélectionner un module.' });
      return;
    }
    const chargesPayload = Object.entries(affectationsParEnseignant).map(
      ([enseignantNom, data]) => {
        const enseignant = enseignants.find(e => String(e.id) === String(data.enseignantId));
        const coordinateur = enseignants.find(e => String(e.id) === String(data.coordinateurId));
        if (!enseignant) {
          return null;
        }
        const nbTD = data.groupes.filter((g) => g.startsWith('Groupe-TD')).length;
        const nbTP = data.groupes.filter((g) => g.startsWith('Groupe-TP')).length;
        const nbSortie = data.groupes.filter((g) => g.startsWith('Groupe-Sortie')).length;
        
        // Vérifier si l'enseignant est le coordinateur
        const isCoordinateur = data.enseignantId === data.coordinateurId;
        
        // Les heures CM sont à 0 si l'enseignant n'est pas coordinateur
        const heuresCM = isCoordinateur ? Number(module.heuresCours || 0) : 0;
        const heuresTD = Number(module.heuresTD || 0) * nbTD;
        const heuresTP = Number(module.heuresTP || 0) * nbTP;
        const heuresSortie = Number(module.NbrheurSortie || 0) * nbSortie;
        const totalHeures = heuresCM + heuresTD + heuresTP + heuresSortie;

        const payload = {
          enseignantId: Number(enseignant.id),
          coordinateurId: coordinateur ? Number(coordinateur.id) : null,
          session: selectedSession || '',
          programme: selectedProgramme || '',
          semester: selectedSemester || '',
          nbrDeGroupeTd: nbTD,
          nbrDeGroupeTp: nbTP,
          nbrDeGroupeSortie: nbSortie,
          totaleHeurCm: heuresCM,
          totaleHeurTd: heuresTD,
          totaleHeurTp: heuresTP,
          totaleHeurSortie: heuresSortie,
          totalHeures: totalHeures,
          filiere: { id: selectedFiliere?.id },
          module: {
            idModule: Number(module.idModule)
          }
        };
        return payload;
      }
    ).filter(Boolean);
    try {
      await saveCharges(token, chargesPayload);
      setPopup({ open: true, type: 'success', message: 'Affectations enregistrées avec succès !' });
      setAffectations([]);
      setGroupesSelectionnes([]);
      setSelectedEnseignant('');
      setSelectedCoordinateur('');
      setSelectedModule('');
      setIsModuleAffected(true);
    } catch (error) {
      setToast({ open: true, type: 'error', message: "Erreur lors de l'enregistrement des affectations." });
    }
  };

  return (
    <div className="flex flex-col w-full h-full px-6 mt-6">
      {toast.open && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast({ ...toast, open: false })}
        />
      )}
      {popup.open && (
        <PopupMessage
          type={popup.type}
          message={popup.message}
          onClose={() => setPopup({ ...popup, open: false })}
          onOk={() => setPopup({ ...popup, open: false })}
        />
      )}
      <div className="flex items-center gap-4 mb-6">
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
          onClick={() => navigate('/affectation')}
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold">Nouvelle Affectation - Étape 2</h1>
      </div>
      <div className="bg-gray-100 p-4 rounded-lg mb-6">
        <div className="flex flex-wrap items-center space-x-2 text-sm font-medium text-gray-700">
          <span>Programme: {selectedProgramme}</span>
          <span className="mx-2">|</span>
          <span>Session: {selectedSession}</span>
          <span className="mx-2">|</span>
          <span>Semestre: {selectedSemester}</span>
          <span className="mx-2">|</span>
          <span>Filière: {selectedFiliere?.nom}</span>

        </div>
      </div>
      <form onSubmit={handleAffecter} className="bg-white p-6 rounded shadow space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-semibold">Module</label>
            <Select
              options={moduleOptions}
              value={selectedModuleOption}
              onChange={(selectedOption) => setSelectedModule(selectedOption ? selectedOption.value : '')}
              placeholder="-- Choisir un module --"
              className="text-sm"
              classNamePrefix="react-select"
              isClearable
              isDisabled={isModuleAffected}
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold">Coordinateur</label>
            <Select
              options={enseignantOptions}
              value={selectedCoordinateurOption}
              onChange={(selectedOption) => setSelectedCoordinateur(selectedOption ? selectedOption.value : '')}
              placeholder="-- Choisir un coordinateur --"
              className="text-sm"
              classNamePrefix="react-select"
              isClearable
              isDisabled={isModuleAffected}
            />
          </div>
          <div>
            <label className="block mb-2 font-semibold text-gray-700">Groupes</label>
            <div className="bg-white border border-gray-300 rounded-2xl shadow p-3 max-h-60 overflow-y-auto space-y-2">
              {generatedGroupes.map((groupe) => {
                const dejaAffecte = affectations.some((aff) => aff.groupe === groupe);
                let bgColor = 'bg-gray-50';
                let textColor = 'text-gray-800';
                if (groupe.startsWith('Groupe-TP')) {
                  bgColor = 'bg-blue-100';
                  textColor = 'text-blue-900';
                } else if (groupe.startsWith('Groupe-TD')) {
                  bgColor = 'bg-green-100';
                  textColor = 'text-green-900';
                } else if (groupe.startsWith('Groupe-Sortie')) {
                  bgColor = 'bg-orange-100';
                  textColor = 'text-orange-900';
                }
                return (
                  <label
                    key={groupe}
                    className={`flex items-center justify-between p-3 rounded-xl border transition ${dejaAffecte
                        ? 'bg-gray-200 border-gray-200 text-gray-500 cursor-not-allowed'
                        : `${bgColor} border-gray-300 hover:opacity-90 ${textColor}`
                      }`}
                  >
                    <div className="flex items-center space-x-3">
                      <input
                        type="checkbox"
                        checked={groupesSelectionnes.includes(groupe) || dejaAffecte}
                        disabled={dejaAffecte || isModuleAffected}
                        onChange={() => toggleGroupeSelection(groupe)}
                        className="accent-blue-600"
                      />
                      <span className="font-medium">{groupe}</span>
                    </div>
                    {dejaAffecte && (
                      <span className="text-xs italic text-gray-600">(déjà affecté)</span>
                    )}
                  </label>
                );
              })}
            </div>
          </div>
          <div>
            <label className="block mb-1 font-semibold">Enseignant</label>
            <Select
              options={enseignantOptions}
              value={selectedEnseignantOption}
              onChange={(selectedOption) => setSelectedEnseignant(selectedOption ? selectedOption.value : '')}
              placeholder="-- Choisir un enseignant --"
              className="text-sm"
              classNamePrefix="react-select"
              isClearable
              isDisabled={isModuleAffected}
            />
          </div>
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
            disabled={!selectedModule || !selectedEnseignant || groupesSelectionnes.length === 0 || isModuleAffected}
          >
            Affecter
          </button>
        </div>
      </form>
      {Object.keys(affectationsParEnseignant).length > 0 && (
        <>
          <div className="bg-white p-6 rounded shadow mt-8">
            <h3 className="text-xl font-bold mb-4">Affectations</h3>
            <div className="overflow-x-auto">
              <table className="w-full table-auto border">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="border px-4 py-2 text-left">Enseignant</th>
                    <th className="border px-4 py-2 text-left">Groupes</th>
                    <th className="border px-4 py-2 text-center">Coordinateur</th>
                    <th className="border px-4 py-2 text-center">Heures CM</th>
                    <th className="border px-4 py-2 text-center">Heures TD</th>
                    <th className="border px-4 py-2 text-center">Heures TP</th>
                    <th className="border px-4 py-2 text-center">Heures Sortie</th>
                    <th className="border px-4 py-2 text-center">Total</th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(affectationsParEnseignant).map(
                    ([enseignant, data], i) => {
                      const heures = calculerTotalHeures(enseignant);
                      return (
                        <tr key={i} className="hover:bg-gray-50">
                          <td className="border px-4 py-2 font-medium">
                            {enseignants.find(e => String(e.id) === String(data.enseignantId))?.nom || enseignant}
                          </td>
                          <td className="border px-4 py-2">
                            <div className="flex flex-wrap gap-1">
                              {data.groupes.map((groupe, idx) => (
                                <span
                                  key={idx}
                                  className={`px-2 py-1 rounded text-xs font-medium ${groupe.startsWith('Groupe-TD')
                                      ? 'bg-green-100 text-green-800'
                                      : groupe.startsWith('Groupe-TP')
                                        ? 'bg-blue-100 text-blue-800'
                                        : 'bg-orange-100 text-orange-800'
                                    }`}
                                >
                                  {groupe}
                                </span>
                              ))}
                            </div>
                          </td>
                          <td className="border px-4 py-2 text-center">
                            <input
                              type="checkbox"
                              checked={data.enseignantId === data.coordinateurId}
                              readOnly
                              className="form-checkbox text-blue-600"
                            />
                          </td>
                          <td className="border px-4 py-2 text-center font-medium">
                            {heures.cm}
                          </td>
                          <td className="border px-4 py-2 text-center font-medium">
                            {heures.td}
                          </td>
                          <td className="border px-4 py-2 text-center font-medium">
                            {heures.tp}
                          </td>
                          <td className="border px-4 py-2 text-center font-medium">
                            {heures.sortie}
                          </td>
                          <td className="border px-4 py-2 text-center font-bold text-blue-600">
                            {heures.total}
                          </td>
                        </tr>
                      );
                    }
                  )}
                </tbody>
              </table>
            </div>
          </div>
          <div className="flex justify-end mt-4">
            <button
              onClick={handleEnregistrer}
              className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 font-medium"
              disabled={isModuleAffected}
            >
              Enregistrer les Affectations
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default GenererGroupesPage2New;