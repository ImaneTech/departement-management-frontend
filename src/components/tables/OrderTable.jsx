import React from 'react';
import { Eye, Trash, Pencil } from "lucide-react";

export default function OrderTable({ 
  orders = [], 
  onView, 
  onEdit, 
  onDelete,
  getStatusStyle 
}) {
  return (
    <div className="overflow-x-auto rounded-lg border border-gray-300">
      <table className="w-full border-collapse table-auto text-center rounded-lg overflow-hidden">
        <thead className="bg-gray-100 text-gray-700 border-b border-gray-300">
          <tr>
            <th className="px-6 py-4 border-gray-300 border-r last:border-r-0">DATE</th>
            <th className="px-6 py-4 border-gray-300 border-r last:border-r-0">STATUT</th>
            <th className="px-6 py-4 border-gray-300">ACTIONS</th>
          </tr>
        </thead>
        <tbody>
          {orders.length === 0 ? (
            <tr>
              <td colSpan="3" className="px-6 py-6 text-center text-gray-500">
                Aucune commande trouvée.
              </td>
            </tr>
          ) : (
            orders.map(({ id, date, status }, idx) => (
              <tr
                key={id}
                className={`
                  bg-white border-gray-300 border-b
                  hover:bg-gray-50 cursor-pointer transition-shadow shadow-sm hover:shadow-md
                  ${idx === orders.length - 1 ? "rounded-b-lg" : ""}
                `}
              >
                <td
                  onClick={() => onView(id)}
                  className="px-6 py-4 border-r border-gray-300 cursor-pointer"
                >
                  {new Date(date).toLocaleDateString()}
                </td>
                <td className="px-6 py-4 border-r border-gray-300">
                  <span className={getStatusStyle(status)}>{status}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex justify-center items-center gap-4">
                    <button
                      onClick={() => onView(id)}
                      className="text-green-600 hover:text-green-800"
                      title="Voir"
                    >
                      <Eye size={18} />
                    </button>
                    <button
                      onClick={() => onEdit(id)}
                      className="text-blue-600 hover:text-blue-800"
                      title="Modifier"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      onClick={() => onDelete(id)}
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