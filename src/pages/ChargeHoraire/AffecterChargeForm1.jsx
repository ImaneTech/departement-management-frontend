


import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { fetchFilieres } from '../../services/chargeService';
import { ArrowLeft } from "lucide-react";
import Select from "react-select";
import Toast from '../../components/Toast';
import PopupMessage from '../../components/PopupMessage';

const GenererGroupesPage1New = () => {
  const navigate = useNavigate();
  const token = localStorage.getItem("access_token");

  const sessionOptions = [
    { value: "Printemps", label: "Printemps" },
    { value: "Automne", label: "Automne" },
  ];

  const programmeOptions = [
    { value: "DEUST", label: "DEUST" },
    { value: "Licence", label: "Licence" },
    { value: "Master", label: "Master" },
    { value: "Ingénierie", label: "Ingénierie" }, 
  ];

  const programmeToSemesters = {
    DEUST: ["S1", "S2", "S3", "S4"],
    Licence: ["S5", "S6"],
    Master: ["S1", "S2", "S3", "S4"],
    Ingénierie: ["S1", "S2", "S3", "S4", "S5", "S6"],
  };

  const [filieres, setFilieres] = useState([]);
  const [selectedFiliere, setSelectedFiliere] = useState(null);
  const [selectedSession, setSelectedSession] = useState(null);
  const [selectedProgramme, setSelectedProgramme] = useState(null);
  const [selectedSemester, setSelectedSemester] = useState(null);
  const [groupesTD, setGroupesTD] = useState(1);
  const [groupesTP, setGroupesTP] = useState(1);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });

  const filiereOptions = filieres.map(f => ({ value: f.id, label: f.nom }));

  // Generate semester options dynamically based on selectedProgramme
  const semesterOptions = selectedProgramme
    ? programmeToSemesters[selectedProgramme.value].map((sem) => ({
        value: sem,
        label: sem,
      }))
    : [];

  useEffect(() => {
    const fetchData = async () => {
      try {
        const filieresData = await fetchFilieres();
        setFilieres(filieresData);
      } catch (error) {
        setToast({ open: true, type: 'error', message: 'Erreur lors du chargement des filières.' });
      }
    };
    fetchData();
  }, []);

  // Reset semester when programme changes
  useEffect(() => {
    setSelectedSemester(null);
  }, [selectedProgramme]);

  const handleGenerer = () => {
    if (!selectedFiliere || !selectedSession || !selectedProgramme || !selectedSemester) {
      setToast({ open: true, type: 'error', message: 'Veuillez sélectionner la filière, la session, le programme et le semestre.' });
      return;
    }

    const groupes = [];
    for (let i = 1; i <= groupesTD; i++) {
      groupes.push(`Groupe-TD${i}`);
    }
    for (let i = 1; i <= groupesTP; i++) {
      groupes.push(`Groupe-TP${i}`);
    }
    for (let i = 1; i <= groupesTP; i++) {
      groupes.push(`Groupe-Sortie${i}`);
    }

    // Find the full filiere object
    const selectedFiliereObject = filieres.find(f => f.id === selectedFiliere.value);

    const nbTD = groupes.filter((g) => g.startsWith('Groupe-TD')).length;
    const nbTP = groupes.filter((g) => g.startsWith('Groupe-TP')).length;

    const payload = {
  generatedGroupes: groupes,
  selectedFiliere: selectedFiliereObject, // Ceci contient l'objet filière complet
  selectedSession: selectedSession.value,
  selectedProgramme: selectedProgramme.value,
  selectedSemester: selectedSemester.value,
  nbr_de_groupe_td: nbTD,
  nbr_de_groupe_tp: nbTP,
};

navigate('/affectation/modules', {
  state: payload,
});
    // Optional: show a popup for success before navigating
    setPopup({ open: true, type: 'success', message: 'Informations enregistrées. Passez à l\'étape suivante.' });
    setTimeout(() => {
      setPopup({ ...popup, open: false });
      navigate('/affectation/modules', {
        state: payload,
      });
    }, 1500);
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
          onOk={() => {
            setPopup({ ...popup, open: false });
            navigate('/affectation/modules');
          }}
        />
      )}
      <div className="flex items-center gap-4 mb-6">
        <button
          className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
          onClick={() => navigate(-1)}
        >
          <ArrowLeft className="w-5 h-5 text-gray-600" />
        </button>
        <h1 className="text-2xl font-bold">Nouvelle Affectation - Étape 1</h1>
      </div>
      <div className="bg-white p-6 rounded shadow mb-8 space-y-4">
        <div className="grid grid-cols-2 gap-6">
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Programme</label>
            <Select
              options={programmeOptions}
              value={selectedProgramme}
              onChange={setSelectedProgramme}
              placeholder="-- Choisir un programme --"
              isClearable
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Session</label>
            <Select
              options={sessionOptions}
              value={selectedSession}
              onChange={setSelectedSession}
              placeholder="-- Choisir une session --"
              isClearable
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Filière</label>
            <Select
              options={filiereOptions}
              value={selectedFiliere}
              onChange={setSelectedFiliere}
              placeholder="-- Choisir une filière --"
              isClearable
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Semestre</label>
            <Select
              options={semesterOptions}
              value={selectedSemester}
              onChange={setSelectedSemester}
              placeholder="-- Choisir un semestre --"
              isClearable
              isDisabled={!selectedProgramme}
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Nombre de groupes TD</label>
            <input
              type="number"
              min="1"
              value={groupesTD}
              onChange={(e) => {
                const val = e.target.value;
                if (val === '') {
                  setGroupesTD(0);
                  return;
                }
                const num = Number(val);
                if (!isNaN(num) && Number.isInteger(num)) {
                  setGroupesTD(val);
                }
              }}
              className="w-full p-2 border rounded"
            />
          </div>
          <div>
            <label className="block mb-1 font-semibold text-gray-700">Nombre de groupes TP</label>
            <input
              type="number"
              min="1"
              value={groupesTP}
              onChange={(e) => {
                const val = e.target.value;
                if (val === '') {
                  setGroupesTP(0);
                  return;
                }
                const num = Number(val);
                if (!isNaN(num) && Number.isInteger(num)) {
                  setGroupesTP(val);
                }
              }}
              className="w-full p-2 border rounded"
            />
          </div>
        </div>
      </div>
      <div className="flex justify-end mb-10">
        <button
          onClick={handleGenerer}
          className="bg-blue-600 text-white px-8 py-3 rounded text-lg hover:bg-blue-700 transition"
        >
          Suivant
        </button>
      </div>
    </div>
  );
};

export default GenererGroupesPage1New;