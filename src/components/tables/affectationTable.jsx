import React from "react";
import { Trash } from "lucide-react";

export default function AffectationTable({ affectations = [], onDelete }) {
  return (
    <div className="border border-gray-300 rounded-lg">
      <div className="relative h-[calc(100vh-200px)]">
        <div className="overflow-auto h-full">
          <div className="min-w-[800px]">
            <table className="w-full border-collapse table-auto text-center">
              <thead className="bg-gray-100 text-gray-700 sticky top-0 z-10">
                <tr>
                  <th className="px-6 py-4 whitespace-nowrap">Enseignant</th>
                  <th className="px-6 py-4 whitespace-nowrap">Programme</th>
                  <th className="px-6 py-4 whitespace-nowrap">Session</th>
                  <th className="px-6 py-4 whitespace-nowrap">Semestre</th>
                  <th className="px-6 py-4 whitespace-nowrap">Filière</th>
                  <th className="px-6 py-4 whitespace-nowrap">Module</th>
                  <th className="px-6 py-4 whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody>
                {affectations.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-6 text-center text-gray-500">
                      Aucune affectation trouvée.
                    </td>
                  </tr>
                ) : (
                  affectations.map((a, idx) => {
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
                        <td className="px-6 py-4 whitespace-nowrap font-medium">{enseignantNom}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.programme}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.session}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.semester}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.filiere?.nom}</td>
                        <td className="px-6 py-4 whitespace-nowrap">{a.module?.intitule}</td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex justify-center items-center">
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
