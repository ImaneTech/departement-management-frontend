import React from "react";
import { Eye, Pencil, Trash } from "lucide-react";

export default function ModuleTable({
  modules = [],
  onView,
  onEdit,
  onDelete,
}) {
  return (
    <div className="rounded-lg overflow-hidden border border-gray-300 shadow-md max-h-[600px] overflow-y-auto overflow-x-auto">
      <table className="w-[1500px] border-collapse table-auto">
        <thead className="bg-gray-100 text-gray-700 border-b border-gray-300 sticky top-0 z-10">
          <tr>
            <th className="px-6 py-4 whitespace-nowrap text-center">Intitulé</th>
            <th className="px-6 py-4 whitespace-nowrap text-center">Filière</th>
            <th className="px-6 py-4 whitespace-nowrap text-center">Semestre</th>
            <th className="px-6 py-4 whitespace-nowrap text-center">Heures Totales</th>
            <th className="px-6 py-4 whitespace-nowrap text-center">Heures Cours</th>
            <th className="px-6 py-4 whitespace-nowrap text-center">Heures TD</th>
            <th className="px-6 py-4 whitespace-nowrap text-center">Heures TP</th>
            <th className="px-6 py-4 whitespace-nowrap text-center">Heures Sortie</th>
            <th className="px-6 py-4 whitespace-nowrap text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {modules.length === 0 ? (
            <tr>
              <td colSpan="9" className="px-6 py-6 text-center text-gray-500">
                Aucun module trouvé.
              </td>
            </tr>
          ) : (
            modules.map((module) => (
              <tr
                key={module.idModule}
                className="bg-white border-gray-300 border-b hover:bg-gray-50 cursor-pointer transition-shadow shadow-sm hover:shadow-md"
              >
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  {module.intitule}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-center">
                  <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                    module.filiere ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                  }`}>
                    {module.filiere?.nom || 'Non attribuée'}
                  </span>
                </td>
                <td className="px-6 py-4 text-center">{module.semestre}</td>
                <td className="px-6 py-4 text-center">{module.heuresTotales}</td>
                <td className="px-6 py-4 text-center">{module.heuresCours}</td>
                <td className="px-6 py-4 text-center">{module.heuresTD}</td>
                <td className="px-6 py-4 text-center">{module.heuresTP}</td>
                <td className="px-6 py-4 text-center">{module.NbrheurSortie}</td>
                <td className="px-6 py-4 text-center">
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
    </div>
  );
}