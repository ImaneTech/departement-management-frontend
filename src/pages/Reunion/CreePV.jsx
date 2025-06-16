import React, { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { ArrowLeft, FileText, FileType } from 'lucide-react';
import Toast from "../../components/Toast";
import PopupMessage from "../../components/PopupMessage";

const CreePV = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const token = localStorage.getItem("access_token");

  const [reunion, setReunion] = useState({
    id: null,
    sujet: "",
    date: "",
    heure: "",
    lieu: "",
  });

  const [form, setForm] = useState({
    ordreDuJour: "",
    dateProchaine: "",
    personnesPresentes: [],
    personnesAbsentes: [],
    decisions: "",
    remarques: "",
  });

  const [enseignants, setEnseignants] = useState([]);
  const [showPresentDropdown, setShowPresentDropdown] = useState(false);
  const [showAbsentDropdown, setShowAbsentDropdown] = useState(false);
  const [pvId, setPvId] = useState(null);
  const [showToast, setShowToast] = useState(false);
  const [toastMessage, setToastMessage] = useState("");
  const [toastType, setToastType] = useState("success");
  const [showExportPopup, setShowExportPopup] = useState(false);

  const presentRef = useRef(null);
  const absentRef = useRef(null);

  useEffect(() => {
    const headers = {
      "Content-Type": "application/json",
      Authorization: `Bearer ${token}`,
    };

    fetch(`http://localhost:8080/api/reunions/${id}`, {
      method: "GET",
      headers,
    })
      .then((res) => res.json())
      .then((data) => setReunion({ ...data, id: data.id }))
      .catch((err) => console.error("Erreur réunion:", err));

    fetch(`http://localhost:8080/api/reunions/enseignants`, {
      method: "GET",
      headers,
    })
      .then((res) => res.json())
      .then((data) => {
        const formatted = data.map((ens) => ({
          id: ens.idEnseignent,
          name: `Pr. ${ens.nom} ${ens.prenom}`,
        }));
        setEnseignants(formatted);
      })
      .catch((err) => console.error("Erreur enseignants:", err));
  }, [id, token]);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (presentRef.current && !presentRef.current.contains(e.target)) {
        setShowPresentDropdown(false);
      }
      if (absentRef.current && !absentRef.current.contains(e.target)) {
        setShowAbsentDropdown(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const toggleProf = (prof, type) => {
    const otherType =
      type === "personnesPresentes"
        ? "personnesAbsentes"
        : "personnesPresentes";

    setForm((prev) => {
      const alreadySelected = prev[type].some((p) => p.id === prof.id);
      const updatedCurrent = alreadySelected
        ? prev[type].filter((p) => p.id !== prof.id)
        : [...prev[type], prof];
      const updatedOther = prev[otherType].filter((p) => p.id !== prof.id);

      return {
        ...prev,
        [type]: updatedCurrent,
        [otherType]: updatedOther,
      };
    });
  };

  const renderDropdown = (type, state, setState, ref) => {
    const otherType =
      type === "personnesPresentes" ? "personnesAbsentes" : "personnesPresentes";

    const availableProfs = enseignants.filter(
      (prof) => !form[otherType].some((p) => p.id === prof.id)
    );

    const isAllSelected =
      availableProfs.length > 0 &&
      availableProfs.every((prof) => form[type].some((p) => p.id === prof.id));

    const toggleSelectAll = () => {
      setForm((prev) => ({
        ...prev,
        [type]: isAllSelected ? [] : availableProfs,
        [otherType]: prev[otherType].filter(
          (p) => !availableProfs.some((a) => a.id === p.id)
        ),
      }));
    };

    return (
      <div className="relative" ref={ref}>
        <label className="block mb-1 font-medium">
          {type === "personnesPresentes" ? "Présents" : "Absents"}
        </label>
        <div
          onClick={() => setState((prev) => !prev)}
          className="cursor-pointer bg-gray-100 border border-gray-300 p-2 rounded text-gray-700"
        >
          {form[type].length > 0
            ? `${form[type].length} sélectionné(s)`
            : "Choisir des professeurs"}
        </div>

        {state && (
          <div className="absolute z-10 mt-2 bg-white border border-gray-300 rounded shadow w-full max-h-48 overflow-y-auto">
            <label className="flex items-center p-2 hover:bg-gray-100 cursor-pointer border-b border-gray-200">
              <input
                type="checkbox"
                checked={isAllSelected}
                onChange={toggleSelectAll}
                className="mr-2 accent-blue-600"
              />
              Tout sélectionner
            </label>

            {availableProfs.map((prof) => (
              <label
                key={prof.id}
                className="flex items-center p-2 hover:bg-gray-100 cursor-pointer"
              >
                <input
                  type="checkbox"
                  checked={form[type].some((p) => p.id === prof.id)}
                  onChange={() => toggleProf(prof, type)}
                  className="mr-2 accent-blue-600"
                />
                {prof.name}
              </label>
            ))}
          </div>
        )}
      </div>
    );
  };

  const handleSave = async () => {
    const payload = {
      sujet: reunion.sujet,
      date: reunion.date,
      heure: reunion.heure,
      lieu: reunion.lieu,
      ordreDuJour: form.ordreDuJour,
      decisions: form.decisions,
      remarques: form.remarques,
      dateProchaine: form.dateProchaine,
      personnesPresentes: form.personnesPresentes.map((p) => p.id),
      personnesAbsentes: form.personnesAbsentes.map((p) => p.id),
    };

    try {
      const res = await fetch(`http://localhost:8080/api/pv`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error("Échec de la requête");
      const data = await res.json();
      setPvId(data.idPV);
      setToastMessage("PV enregistré avec succès !");
      setToastType("success");
      setShowToast(true);
      navigate(-1, { state: { pvCreated: true, reunionId: reunion.id } });
    } catch (err) {
      console.error("Erreur lors de l'enregistrement :", err);
      setToastMessage("Erreur lors de l'enregistrement du PV.");
      setToastType("error");
      setShowToast(true);
    }
  };

  const downloadFile = async (url, filename) => {
    try {
      const res = await fetch(url, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Erreur lors du téléchargement");

      const blob = await res.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = downloadUrl;
      a.download = filename;
      document.body.appendChild(a);
      a.click();
      a.remove();
      window.URL.revokeObjectURL(downloadUrl);
    } catch (error) {
      console.error("Téléchargement échoué :", error);
      alert(error.message);
    }
  };

  return (
    <div className="min-h-screen ">
      {showToast && (
        <Toast
          type={toastType}
          message={toastMessage}
          onClose={() => setShowToast(false)}
        />
      )}
      {showExportPopup && (
        <PopupMessage
          type="success"
          message="Voulez-vous exporter le PV ?"
          onClose={() => setShowExportPopup(false)}
          onOk={() => setShowExportPopup(false)}
        />
      )}
      <div className="container mx-auto px-4 py-8">
        <div className="bg-white/90 backdrop-blur-sm rounded-xl shadow-lg p-8">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-4">
              <button
                onClick={() => navigate(-1)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-white/80 hover:bg-white shadow-md transition-all duration-200 hover:shadow-lg border border-gray-200"
                title="Retour"
              >
                <ArrowLeft className="w-5 h-5 text-gray-600" />
              </button>
              <h2 className="text-2xl font-bold text-black-800">
                Procès-Verbal
              </h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Row 1: Subject and Location */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Sujet</label>
              <input type="text" value={reunion.sujet} disabled className="w-full p-3 border border-gray-300 rounded-lg bg-white/80" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Lieu</label>
              <input type="text" value={reunion.lieu} disabled className="w-full p-3 border border-gray-300 rounded-lg bg-white/80" />
            </div>

            {/* Row 2: Date and Time */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
              <input type="text" value={reunion.date} disabled className="w-full p-3 border border-gray-300 rounded-lg bg-white/80" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Heure</label>
              <input type="text" value={reunion.heure} disabled className="w-full p-3 border border-gray-300 rounded-lg bg-white/80" />
            </div>

            {/* Row 3: Present and Absent Professors */}
            {renderDropdown("personnesPresentes", showPresentDropdown, setShowPresentDropdown, presentRef)}
            {renderDropdown("personnesAbsentes", showAbsentDropdown, setShowAbsentDropdown, absentRef)}

            {/* Row 4: Agenda and Decisions */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ordre du jour</label>
              <textarea name="ordreDuJour" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white/80 focus:ring-2 focus:ring-purple-500 focus:border-purple-500" rows="3" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Décisions prises</label>
              <textarea name="decisions" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white/80 focus:ring-2 focus:ring-purple-500 focus:border-purple-500" rows="3" />
            </div>

            {/* Row 5: Next Meeting Date and Remarks */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Date prochaine réunion</label>
              <input type="date" name="dateProchaine" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white/80 focus:ring-2 focus:ring-purple-500 focus:border-purple-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Remarques</label>
              <textarea name="remarques" onChange={handleChange} className="w-full p-3 border border-gray-300 rounded-lg bg-white/80 focus:ring-2 focus:ring-purple-500 focus:border-purple-500" rows="3" />
            </div>
          </div>

          <div className="flex justify-end mt-8">
            <button onClick={handleSave} className="px-8 py-3 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg shadow-md hover:shadow-lg transition-all duration-200">
              Enregistrer
            </button>
          </div>

          {pvId && (
            <div className="flex items-center gap-4 mt-4">
              <button onClick={() => downloadFile(`http://localhost:8080/api/pv/pdf/${pvId}`, `pv_${pvId}.pdf`)} className="flex items-center gap-3 px-6 py-3 bg-red-100 hover:bg-red-200 text-red-700 font-medium rounded-lg shadow-sm hover:shadow transition-all duration-200 text-lg">
                <FileText className="w-6 h-6" />
                PDF
              </button>
              <button onClick={() => downloadFile(`http://localhost:8080/api/pv/word/${pvId}`, `pv_${pvId}.docx`)} className="flex items-center gap-3 px-6 py-3 bg-blue-100 hover:bg-blue-200 text-blue-700 font-medium rounded-lg shadow-sm hover:shadow transition-all duration-200 text-lg">
                <FileType className="w-6 h-6" />
                Word
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CreePV;
