import React from 'react';
import { FaEdit, FaTrash, FaEye } from 'react-icons/fa';

const FiliereTable = ({ filieres, onView, onEdit, onDelete }) => {
  return (
    <div className="rounded-lg overflow-hidden border border-gray-300 shadow-md max-h-[600px] overflow-y-auto overflow-x-auto">
    <table className="w-[1500px] border-collapse table-auto">
      <thead className="bg-gray-100 text-gray-700 border-b border-gray-300 sticky top-0 z-10">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
             Intitulé
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Cycle
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Nombre de semestres
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Capacité
            </th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
              Actions
            </th>
          </tr>
        </thead>
        <tbody className="bg-white divide-y divide-gray-200">
          {filieres.map((filiere) => (
            <tr key={filiere.id}>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {filiere.nom}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {filiere.cycle}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {filiere.nombreSemestres}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                {filiere.capacite}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                <div className="flex space-x-3">
                  <button
                    onClick={() => onView(filiere.id)}
                    className="text-blue-600 hover:text-blue-900"
                    title="Voir"
                  >
                    <FaEye />
                  </button>
                  <button
                    onClick={() => onEdit(filiere.id)}
                    className="text-yellow-600 hover:text-yellow-900"
                    title="Modifier"
                  >
                    <FaEdit />
                  </button>
                  <button
                    onClick={() => onDelete(filiere.id)}
                    className="text-red-600 hover:text-red-900"
                    title="Supprimer"
                  >
                    <FaTrash />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default FiliereTable; 