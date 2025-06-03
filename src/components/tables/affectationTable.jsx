import React from "react";
import { Eye, Pencil, Trash } from "lucide-react";

export default function AffectationTable({ affectations = [], onView, onEdit, onDelete }) {
  return (
    <div className="border border-gray-300 rounded-lg">
      <div className="relative h-[calc(100vh-200px)]">
        <div className="overflow-auto h-full">
          <div className="min-w-[1200px]">
            <table className="w-full border-collapse table-auto text-center">
              <thead className="bg-gray-100 text-gray-700 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-4 whitespace-nowrap">Programme</th>
                  <th className="px-6 py-4 whitespace-nowrap">Session</th>
                  <th className="px-6 py-4 whitespace-nowrap">Semestre</th>
                  <th className="px-6 py-4 whitespace-nowrap">Filière</th>
                  <th className="px-6 py-4 whitespace-nowrap">Module</th>
                  <th className="px-6 py-4 whitespace-nowrap">Enseignant</th>
                  <th className="px-6 py-4 whitespace-nowrap">Groupes TD</th>
                  <th className="px-6 py-4 whitespace-nowrap">Groupes TP</th>
                  <th className="px-6 py-4 whitespace-nowrap">Groupes Sortie</th>
                  <th className="px-6 py-4 whitespace-nowrap">Heures CM</th>
                  <th className="px-6 py-4 whitespace-nowrap">Heures TD</th>
                  <th className="px-6 py-4 whitespace-nowrap">Heures TP</th>
                  <th className="px-6 py-4 whitespace-nowrap">Heures Sortie</th>
                  <th className="px-6 py-4 whitespace-nowrap">Total Heures</th>
                  <th className="px-6 py-4 whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody>
                {affectations.length === 0 ? (
                  <tr>
                    <td colSpan="15" className="px-6 py-6 text-center text-gray-500">
                      Aucune affectation trouvée.
                    </td>
                  </tr>
                ) : (
                  affectations.map((a, idx) => {
                    // Calculer le total des heures
                    const totalHeures = (
                      (a.totaleHeurCm || 0) +
                      (a.totaleHeurTd || 0) +
                      (a.totaleHeurTp || 0) +
                      (a.totaleHeurSortie || 0)
                    );

                    // Formater le nom complet de l'enseignant
                    const enseignantNom = a.enseignant ? 
                      `${a.enseignant.nom} ${a.enseignant.prenom}` : 
                      'Non assigné';

                    return (
                      <tr
                        key={idx}
                        className={`bg-white border-b border-gray-300 hover:bg-gray-50 cursor-pointer transition-shadow shadow-sm hover:shadow-md ${
                          idx === affectations.length - 1 ? "rounded-b-lg" : ""
                        }`}
                      >
                        <td className="px-6 py-4 whitespace-nowrap">{a.programme}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.session}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.semester}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.filiere?.nom}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.module?.intitule}</td>
                        <td className="px-6 py-4 whitespace-nowrap font-medium">{enseignantNom}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.nbrDeGroupeTd || 0}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.nbrDeGroupeTp || 0}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.nbrDeGroupeSortie || 0}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.totaleHeurCm || 0}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.totaleHeurTd || 0}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.totaleHeurTp || 0}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.totaleHeurSortie || 0}</td>
                        <td className="px-6 py-4 whitespace-nowrap font-medium">{totalHeures}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex justify-center items-center gap-4">
                            <button onClick={() => onView(a.id)} className="text-green-600 hover:text-green-800" title="Voir">
                              <Eye size={18} />
                            </button>
                            <button onClick={() => onEdit(a.id)} className="text-blue-600 hover:text-blue-800" title="Modifier">
                              <Pencil size={18} />
                            </button>
                            <button onClick={() => onDelete(a.id)} className="text-red-600 hover:text-red-800" title="Supprimer">
                              <Trash size={18} />
                            </button>
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
