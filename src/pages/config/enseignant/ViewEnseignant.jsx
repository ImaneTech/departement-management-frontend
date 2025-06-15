import React, { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getEnseignantById } from "../../../services/enseignantService";
import Toast from '../../../components/Toast';
import PopupMessage from '../../../components/PopupMessage';

const ViewEnseignant = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [enseignant, setEnseignant] = useState(null);
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });

  useEffect(() => {
    const fetchEnseignant = async () => {
      try {
        const data = await getEnseignantById(id);
        setEnseignant(data);
      } catch (err) {
        setToast({ open: true, type: 'error', message: 'Une erreur est survenue lors du chargement des données de l\'enseignant. Veuillez réessayer.' });
      } finally {
        setLoading(false);
      }
    };
    fetchEnseignant();
  }, [id]);

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-gray-600">Chargement en cours...</div>
    </div>
  );

  if (!enseignant) return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-red-600">Aucun enseignant trouvé avec cet identifiant.</div>
    </div>
  );

  return (
    <div className="min-h-screen flex">
      {toast.open && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast({ ...toast, open: false })}
        />
      )}
      <div className="flex-1 p-10">
        <div className="max-w-4xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-bold text-gray-700">Détails de l'Enseignant</h2>
            <button
              onClick={() => navigate('/enseignant')}
              className="px-4 py-2 text-gray-600 hover:text-gray-800"
            >
              Retour
            </button>
          </div>

          <div className="bg-white shadow-md rounded-lg p-6">
            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <dt className="text-sm font-medium text-gray-500">Nom</dt>
                <dd className="mt-1 text-lg text-gray-900">{enseignant.nom}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Prénom</dt>
                <dd className="mt-1 text-lg text-gray-900">{enseignant.prenom}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Email</dt>
                <dd className="mt-1 text-lg text-gray-900">{enseignant.email}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Téléphone</dt>
                <dd className="mt-1 text-lg text-gray-900">{enseignant.telephone}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Date de Naissance</dt>
                <dd className="mt-1 text-lg text-gray-900">{new Date(enseignant.dateNaissance).toLocaleDateString()}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Adresse</dt>
                <dd className="mt-1 text-lg text-gray-900">{enseignant.adresse}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Sexe</dt>
                <dd className="mt-1 text-lg text-gray-900">{enseignant.sexe}</dd>
              </div>
              <div>
                <dt className="text-sm font-medium text-gray-500">Statut</dt>
                <dd className="mt-1 text-lg text-gray-900">{enseignant.status}</dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewEnseignant;