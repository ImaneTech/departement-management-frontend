import React from "react";
import { Eye, Trash, Pencil } from "lucide-react";

export default function EnseignantTable({
  enseignants = [],
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <table className="w-full border-collapse table-auto text-center rounded-lg overflow-hidden">
      <thead className="bg-gray-100 text-gray-700 border-b border-gray-300">
        <tr>
          <th className="px-6 py-4">Nom</th>
          <th className="px-6 py-4">Prénom</th>
          <th className="px-6 py-4">Email</th>
          <th className="px-6 py-4">Téléphone</th>
          <th className="px-6 py-4">Status</th>
          <th className="px-6 py-4">Actions</th>
        </tr>
      </thead>
      <tbody>
        {enseignants.length === 0 ? (
          <tr>
            <td colSpan="6" className="px-6 py-6 text-center text-gray-500">
              Aucun enseignant trouvé.
            </td>
          </tr>
        ) : (
          enseignants.map((enseignant) => (
            <tr key={enseignant.idEnseignent} className="border-b border-gray-200 hover:bg-gray-50">
              <td className="px-6 py-4">{enseignant.nom}</td>
              <td className="px-6 py-4">{enseignant.prenom}</td>
              <td className="px-6 py-4">{enseignant.email}</td>
              <td className="px-6 py-4">{enseignant.telephone}</td>
              <td className="px-6 py-4">{enseignant.status}</td>
              <td className="px-6 py-4">
                <div className="flex justify-center items-center gap-4">
                  <button
                    onClick={() => onView(enseignant.idEnseignent)}
                    className="text-green-600 hover:text-green-800"
                    title="Voir"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={() => onEdit(enseignant.idEnseignent)}
                    className="text-blue-600 hover:text-blue-800"
                    title="Modifier"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={() => onDelete(enseignant.idEnseignent)}
                    className="text-red-600 hover:text-red-800"
                    title="Supprimer"
                  >
                    <Trash size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );
}