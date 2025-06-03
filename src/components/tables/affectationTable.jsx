import React from "react";
import { Eye, Pencil, Trash } from "lucide-react";

export default function AffectationTable({ affectations = [], onView, onEdit, onDelete }) {
  return (
    <div className="border border-gray-300 rounded-lg">
      <div className="relative h-[calc(100vh-200px)]">
        <div className="overflow-auto">
          <table className="w-full border-collapse table-auto text-center">
            <thead className="bg-gray-100 text-gray-700 sticky top-0">
              <tr>
                <th className="px-6 py-4 whitespace-nowrap">Enseignant</th>
                <th className="px-6 py-4 whitespace-nowrap">Grade</th>
                <th className="px-6 py-4 whitespace-nowrap">Statut</th>
                <th className="px-6 py-4 whitespace-nowrap">CM</th>
                <th className="px-6 py-4 whitespace-nowrap">TD</th>
                <th className="px-6 py-4 whitespace-nowrap">TP</th>
                <th className="px-6 py-4 whitespace-nowrap">Total</th>
                <th className="px-6 py-4 whitespace-nowrap">Max</th>
                <th className="px-6 py-4 whitespace-nowrap">État</th>
                <th className="px-6 py-4 whitespace-nowrap">Actions</th>
              </tr>
            </thead>
            <tbody>
              {affectations.length === 0 ? (
                <tr>
                  <td colSpan="10" className="px-6 py-6 text-center text-gray-500">
                    Aucune affectation trouvée.
                  </td>
                </tr>
              ) : (
                affectations.map((a, idx) => {
                  const ratio = a.total / a.max;
                  const color =
                    ratio === 1
                      ? "text-green-600"
                      : ratio < 0.8
                      ? "text-green-500"
                      : ratio > 1
                      ? "text-red-600"
                      : "text-yellow-500";

                  const label =
                    ratio === 1
                      ? "Complet"
                      : ratio < 0.8
                      ? "Incomplet"
                      : ratio > 1
                      ? "Surcharge"
                      : "Presque complet";

                  return (
                    <tr
                      key={idx}
                      className={`bg-white border-b border-gray-300 hover:bg-gray-50 cursor-pointer transition-shadow shadow-sm hover:shadow-md ${
                        idx === affectations.length - 1 ? "rounded-b-lg" : ""
                      }`}
                    >
                      <td onClick={() => onView(a.id)} className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                            {a.initials}
                          </div>
                          <div className="text-left">
                            <div className="font-medium">{a.name}</div>
                            <div className="text-xs text-gray-500">{a.field}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">{a.grade}</td>
                      <td className="px-6 py-4">
                        <span
                          className={`inline-block px-2 py-0.5 text-xs rounded-full font-semibold ${
                            a.status === "Vacataire"
                              ? "bg-yellow-200 text-yellow-800"
                              : "bg-green-100 text-green-800"
                          }`}
                        >
                          {a.status}
                        </span>
                      </td>
                      <td className="px-6 py-4">{a.cm}</td>
                      <td className="px-6 py-4">{a.td}</td>
                      <td className="px-6 py-4">{a.tp}</td>
                      <td className="px-6 py-4">{a.total}</td>
                      <td className="px-6 py-4">{a.max}</td>
                      <td className={`px-6 py-4 font-medium ${color}`}>{label}</td>
                      <td className="px-6 py-4">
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
  );
}
