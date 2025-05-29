import React, { useEffect, useState, useRef } from "react";
import { useParams } from "react-router-dom";
import Sidebar from "../../layouts/Sidebar";
import Header from "../../layouts/Header";

const CreePV = () => {
  const { id } = useParams();
  const token = localStorage.getItem("access_token");

  const [reunion, setReunion] = useState({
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
      .then((data) => setReunion(data))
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

  const renderDropdown = (type, state, setState, ref) => (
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
          {enseignants.map((prof) => (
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
      alert("PV enregistré avec succès !");
    } catch (err) {
      console.error("Erreur lors de l'enregistrement :", err);
      alert("Erreur lors de l'enregistrement du PV.");
    }
  };

  const downloadFile = async (url, filename) => {
  try {
    const res = await fetch(url, {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });

    console.log("Status de la réponse :", res.status); 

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
    <div className="min-h-screen flex">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Header />
      <div className="flex flex-1 items-center justify-center p-6">
        <div className="bg-white rounded shadow-md w-full max-w-5xl p-6">
          <h1 className="text-2xl font-bold mb-4 text-center text-blue-800">Procès-verbal</h1>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block font-medium">Sujet</label>
              <input type="text" value={reunion.sujet} disabled className="w-full p-2 border rounded bg-gray-100" />
            </div>
            <div>
              <label className="block font-medium">Date</label>
              <input type="text" value={reunion.date} disabled className="w-full p-2 border rounded bg-gray-100" />
            </div>
            <div>
              <label className="block font-medium">Heure</label>
              <input type="text" value={reunion.heure} disabled className="w-full p-2 border rounded bg-gray-100" />
            </div>
            <div>
              <label className="block font-medium">Lieu</label>
              <input type="text" value={reunion.lieu} disabled className="w-full p-2 border rounded bg-gray-100" />
            </div>



              <div className="col-span-2">
                <label className="block font-medium">Ordre du jour</label>
                <textarea
                  name="ordreDuJour"
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  rows="3"
                />
              </div>

              <div className="col-span-2">
                <label className="block font-medium">
                  Date prochaine réunion
                </label>
                <input
                  type="date"
                  name="dateProchaine"
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                />
              </div>

              <div className="col-span-2 grid grid-cols-2 gap-4">
                {renderDropdown(
                  "personnesPresentes",
                  showPresentDropdown,
                  setShowPresentDropdown,
                  presentRef
                )}
                {renderDropdown(
                  "personnesAbsentes",
                  showAbsentDropdown,
                  setShowAbsentDropdown,
                  absentRef
                )}
              </div>

              <div className="col-span-2">
                <label className="block font-medium">Décisions prises</label>
                <textarea
                  name="decisions"
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  rows="3"
                />
              </div>

              <div className="col-span-2">
                <label className="block font-medium">Remarques</label>
                <textarea
                  name="remarques"
                  onChange={handleChange}
                  className="w-full p-2 border rounded"
                  rows="3"
                />
              </div>
            </div>

            <div className="flex justify-end space-x-4 mt-6">
              <button
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded"
                onClick={handleSave}
              >
                Enregistrer
              </button>

              <button
                className="px-4 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded"
                disabled={!pvId}
                onClick={() =>
                  downloadFile(
                    `http://localhost:8080/api/pv/pdf/${pvId}`,
                    `pv_${pvId}.pdf`
                  )
                }
              >
                Télécharger en PDF
              </button>

              <button
                className="px-4 py-2 bg-blue-700 hover:bg-blue-800 text-white rounded"
                disabled={!pvId}
                onClick={() =>
                  downloadFile(
                    `http://localhost:8080/api/pv/word/${pvId}`,
                    `pv_${pvId}.docx`
                  )
                }
              >
                Télécharger Word
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const inputField = ({ label, value }) => (
  <div>
    <label className="block font-medium">{label}</label>
    <input
      type="text"
      value={value}
      disabled
      className="w-full p-2 border rounded bg-gray-100"
    />
  </div>
);

export default CreePV;
