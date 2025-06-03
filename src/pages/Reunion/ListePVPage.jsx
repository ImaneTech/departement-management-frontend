import React, { useEffect, useState } from "react";

const ListePVPage = () => {
  const [pvs, setPvs] = useState([]);
  const token = localStorage.getItem("token");

  
  useEffect(() => {
    const fetchPVs = async () => {
      try {
        const response = await fetch("http://localhost:8080/api/reunions", {
          headers: { Authorization: `Bearer ${token}` },
        });

        if (!response.ok) {
          throw new Error("Erreur de récupération des réunions");
        }

        const data = await response.json();

        // On filtre uniquement les réunions qui ont un PV disponible
        const pvsFiltres = data.filter((r) => r.pv_file_path);
        setPvs(pvsFiltres);
      } catch (err) {
        console.error("Erreur chargement PVs", err);
      }
    };

    fetchPVs();
  }, [token]);

  return (
    <div className="p-6">
      <h2 className="text-xl font-bold mb-4">Liste des PVs Uploadés</h2>
      {pvs.length === 0 ? (
        <p>Aucun PV disponible.</p>
      ) : (
        <ul className="space-y-2">
          {pvs.map((pv) => (
            <li
              key={pv.id}
              className="bg-white p-4 shadow rounded flex justify-between items-center"
            >
              <div>
                <strong>{pv.sujet}</strong> — {pv.date}
              </div>
              <a
                href={`http://localhost:8080${pv.pv_file_path}`}
                className="bg-indigo-600 text-white px-3 py-1 rounded"
                target="_blank"
                rel="noopener noreferrer"
              >
                Voir PV
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ListePVPage;
