import React from "react";
import { Eye, Pencil, Trash } from "lucide-react";

export default function ModuleTable({
  modules = [],
  onView,
  onEdit,
  onDelete,
}) {
  return (
  <table className="w-full border-collapse table-auto text-center rounded-lg overflow-hidden">
          <thead className="bg-gray-100 text-gray-700 border-b border-gray-300">
        <tr>
          <th className="px-6 py-4 whitespace-nowrap">Intitulé</th>
          <th className="px-6 py-4 whitespace-nowrap">Semestre</th>
          <th className="px-6 py-4 whitespace-nowrap">Heures Totales</th>
          <th className="px-6 py-4 whitespace-nowrap">Heures Cours</th>
          <th className="px-6 py-4 whitespace-nowrap">Heures TD</th>
          <th className="px-6 py-4 whitespace-nowrap">Heures TP</th>
           <th className="px-6 py-4 whitespace-nowrap">Heures Sortie</th>
          <th className="px-6 py-4 whitespace-nowrap">Actions</th>
        </tr>
      </thead>
      <tbody>
        {modules.length === 0 ? (
          <tr>
            <td colSpan="7" className="px-6 py-6 text-center text-gray-500">
              Aucun module trouvé.
            </td>
          </tr>
        ) : (
          modules.map((module) => (
            <tr
              key={module.idModule}
              className="bg-white border-gray-300 border-b hover:bg-gray-50 cursor-pointer transition-shadow shadow-sm hover:shadow-md"
            >
              <td className="px-6 py-4 whitespace-nowrap">
                {module.intitule}
              </td>
              <td className="px-6 py-4 ">
                {module.semestre}
              </td>
              <td className="px-6 py-4 ">
                {module.heuresTotales}
              </td>
              <td className="px-6 py-4 ">
                {module.heuresCours}
              </td>
              <td className="px-6 py-4 ">
                {module.heuresTD}
              </td>
              <td className="px-6 py-4 ">
                {module.heuresTP}
              </td>
                  <td className="px-6 py-4 ">
                {module.NbrheurSortie}
              </td>
              <td className="px-6 py-4">
                <div className="flex justify-center items-center gap-4">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onView(module.idModule);
                    }}
                    className="text-green-600 hover:text-green-800"
                    title="Voir"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onEdit(module.idModule);
                    }}
                    className="text-blue-600 hover:text-blue-800"
                    title="Modifier"
                  >
                    <Pencil size={18} />
                  </button>
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      onDelete(module.idModule);
                    }}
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