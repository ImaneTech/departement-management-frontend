import React from "react";
import { Eye, Trash, Pencil } from "lucide-react";

export default function FiliereTable({
  filieres = [],
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="border border-gray-300 rounded-lg">
      <div className="relative h-[calc(100vh-200px)]">
        <div className="overflow-auto">
          <table className="w-full border-collapse table-auto text-center">
            <thead className="bg-gray-100 text-gray-700 sticky top-0">
              <tr>
                <th className="px-6 py-4 whitespace-nowrap">Nom</th>
                <th className="px-6 py-4 whitespace-nowrap">Cycle</th>
                <th className="px-6 py-4 whitespace-nowrap">Responsable</th>
                <th className="px-6 py-4 whitespace-nowrap">Capacité</th>
                <th className="px-6 py-4 whitespace-nowrap">Date de création</th>
                <th className="px-6 py-4 whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filieres.length === 0 ? (
                <tr>
                  <td colSpan="6" className="px-6 py-6 text-center text-gray-500">
                    Aucune filière trouvée.
                  </td>
                </tr>
              ) : (
                filieres.map((filiere, idx) => (
                  <tr
                    key={filiere.id}
                    className={`
                      bg-white border-gray-300 border-b
                      hover:bg-gray-50 cursor-pointer transition-shadow shadow-sm hover:shadow-md
                      ${idx === filieres.length - 1 ? "rounded-b-lg" : ""}
                    `}
                  >
                    <td
                      onClick={() => onView(filiere.id)}
                      className="px-6 py-4 "
                    >
                      {filiere.nom}
                    </td>
                    <td className="px-6 py-4 ">{filiere.cycle}</td>
                    <td className="px-6 py-4 ">{filiere.responsable}</td>
                    <td className="px-6 py-4 ">{filiere.capacite}</td>
                    <td className="px-6 py-4 ">
                      {filiere.dateCreation
                        ? new Date(filiere.dateCreation).toLocaleDateString()
                        : "-"}
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex justify-center items-center gap-4">
                        <button
                          onClick={() => onView(filiere.id)}
                          className="text-green-600 hover:text-green-800"
                          title="Voir"
                        >
                          <Eye size={18} />
                        </button>
                        <button
                          onClick={() => onEdit(filiere.id)}
                          className="text-blue-600 hover:text-blue-800"
                          title="Modifier"
                        >
                          <Pencil size={18} />
                        </button>
                        <button
                          onClick={() => onDelete(filiere.id)}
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
        </div>
      </div>
    </div>
  );
}