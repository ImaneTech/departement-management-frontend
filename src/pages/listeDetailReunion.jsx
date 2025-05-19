import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import Sidebar from '../layouts/Sidebar';
const DetaileReunion = () => {
  const { id } = useParams();
  const [reunion, setReunion] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:8080/api/reunions/${id}`)
      .then(response => {
        if (!response.ok) throw new Error(`Erreur HTTP ${response.status}`);
        return response.json();
      })
      .then(data => setReunion(data))
      .catch(() => setError("Impossible de charger la réunion."))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) return <p className="text-center mt-10 text-lg">Chargement...</p>;
  if (error) return <p className="text-center mt-10 text-red-600">{error}</p>;
  if (!reunion) return <p className="text-center mt-10">Réunion introuvable</p>;

  return (
    <div className="max-w-2xl mx-auto mt-12 p-8 bg-gray-100 border border-gray-300 rounded-lg shadow">
      <h2 className="text-2xl font-bold text-blue-800 mb-8 text-center">
        📝 Détails de la Réunion
      </h2>

      <div className="grid grid-cols-[220px_1fr] gap-y-4 gap-x-4 text-[16px] leading-relaxed">
        <div className="text-blue-700 font-semibold text-right">Sujet de la réunion :</div>
        <div className="text-gray-900">{reunion.sujet}</div>

        <div className="text-blue-700 font-semibold text-right">Date :</div>
        <div className="text-gray-900">{reunion.date}</div>

        <div className="text-blue-700 font-semibold text-right">Heure :</div>
        <div className="text-gray-900">{reunion.heure}</div>

        <div className="text-blue-700 font-semibold text-right">Lieu :</div>
        <div className="text-gray-900">{reunion.lieu}</div>

        <div className="text-blue-700 font-semibold text-right">Description :</div>
        <div className="text-gray-900 whitespace-pre-wrap">{reunion.description}</div>

        <div className="text-blue-700 font-semibold text-right">Enseignants :</div>
        <div className="text-gray-900">
          <ul className="list-disc pl-5">
            {reunion.enseignants?.map((ens, i) => (
              <li key={i}>{ens.prenom} {ens.nom}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DetaileReunion;
