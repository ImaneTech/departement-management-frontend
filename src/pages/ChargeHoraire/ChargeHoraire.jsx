import React from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

const teachers = [
  {
    initials: "DSJ",
    name: "Dr. Sarah Johnson",
    field: "Computer Science",
    grade: "Professor",
    status: "Permanent",
    cm: 60,
    td: 80,
    tp: 40,
    total: 180,
    max: 192,
  },
  {
    initials: "DMC",
    name: "Dr. Michael Chen",
    field: "Mathematics",
    grade: "Associate Professor",
    status: "Permanent",
    cm: 90,
    td: 80,
    tp: 40,
    total: 210,
    max: 192,
  },
  {
    initials: "DER",
    name: "Dr. Emily Rodriguez",
    field: "Physics",
    grade: "Assistant Professor",
    status: "Permanent",
    cm: 40,
    td: 70,
    tp: 40,
    total: 150,
    max: 192,
  },
  {
    initials: "DDK",
    name: "Dr. David Kim",
    field: "Engineering",
    grade: "Lecturer",
    status: "Vacataire",
    cm: 30,
    td: 36,
    tp: 30,
    total: 96,
    max: 96,
  },
  {
    initials: "DLW",
    name: "Dr. Lisa Wong",
    field: "Information Systems",
    grade: "Professor",
    status: "Permanent",
    cm: 80,
    td: 70,
    tp: 40,
    total: 190,
    max: 192,
  },
];

function getStatusColor(total, max) {
  const ratio = total / max;
  if (ratio === 1) return "text-green-600";
  if (ratio < 0.8) return "text-green-500";
  if (ratio > 1) return "text-red-600";
  return "text-yellow-500";
}

function getStatusLabel(total, max) {
  if (total === max) return "Complete";
  if (total < max * 0.8) return "Incomplete";
  if (total > max) return "Overload";
  return "Near Complete";
}

export default function ChargeHoraireAccueil() {
  return (
    <div className="p-6 font-sans max-w-5xl mx-auto">
      <h1 className="text-2xl font-semibold mb-6">Teacher Workload Summary</h1>
      
      <div className="bg-white rounded shadow overflow-x-auto">
        <table className="min-w-full table-auto border-collapse">
          <thead>
            <tr className="bg-gray-100 border-b border-gray-300">
              <th className="p-3 text-left text-sm font-semibold">Teacher</th>
              <th className="p-3 text-center text-sm font-semibold">Grade</th>
              <th className="p-3 text-center text-sm font-semibold">Status</th>
              <th className="p-3 text-center text-sm font-semibold">CM</th>
              <th className="p-3 text-center text-sm font-semibold">TD</th>
              <th className="p-3 text-center text-sm font-semibold">TP</th>
              <th className="p-3 text-center text-sm font-semibold">Total Hours</th>
              <th className="p-3 text-center text-sm font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {teachers.map((t, i) => (
              <tr key={i} className="border-b border-gray-200 hover:bg-gray-50">
                <td className="p-3 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center font-bold text-blue-600">
                    {t.initials}
                  </div>
                  <div>
                    <div className="font-medium">{t.name}</div>
                    <div className="text-xs text-gray-500">{t.field}</div>
                  </div>
                </td>
                <td className="text-center text-sm">{t.grade}</td>
                <td className="text-center">
                  <span
                    className={`inline-block px-2 py-0.5 text-xs rounded-full font-semibold ${
                      t.status === "Vacataire"
                        ? "bg-yellow-200 text-yellow-800"
                        : "bg-green-100 text-green-800"
                    }`}
                  >
                    {t.status}
                  </span>
                </td>
                <td className="text-center text-sm">{t.cm}</td>
                <td className="text-center text-sm">{t.td}</td>
                <td className="text-center text-sm">{t.tp}</td>
                <td className="text-center text-sm">
                  <div className="flex flex-col items-center">
                    <span>
                      {t.total} / {t.max}
                    </span>
                    <div className="w-24 h-2 bg-gray-200 rounded-full mt-1 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${getStatusColor(
                          t.total,
                          t.max
                        )}`}
                        style={{ width: `${Math.min((t.total / t.max) * 100, 100)}%` }}
                      />
                    </div>
                  </div>
                </td>
                <td className={`text-center font-medium text-sm ${getStatusColor(t.total, t.max)}`}>
                  {getStatusLabel(t.total, t.max)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="flex justify-end items-center mt-6 gap-2">
        <button
          className="p-2 border border-gray-300 rounded hover:bg-gray-100"
          aria-label="Previous"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <button
          className="p-2 border border-gray-300 rounded hover:bg-gray-100"
          aria-label="Next"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
