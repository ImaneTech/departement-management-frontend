import React, { useEffect, useState } from "react";
import axios from "axios";
import { CalendarDays, Users, ClipboardList, BookOpen } from "lucide-react";
import Sidebar from '../layouts/Sidebar';
import Header from '../layouts/Header';
import { fetchCurrentUser } from '../services/authservice';

// Map departments to image paths
const departmentImages = {
  "electrique": "../assets/couv-electronique.jpg",
  "Mathématiques": "/images/departments/maths.jpg",
  "Physique": "/images/departments/physics.jpg",
  "Chimie": "/images/departments/chemistry.jpg",
  // Add more mappings as needed
};

export default function Dashboard() {
  const [user, setUser] = useState(null);
  const [departmentImage, setDepartmentImage] = useState('');
 useEffect(() => {
    const getUser = async () => {
      try {
        const userData = await fetchCurrentUser();
        setUser(userData);

        const dept = userData.department;
        const imagePath = departmentImages[dept] || '../assets/default.jpg';
        setDepartmentImage(imagePath);
      } catch (err) {
        console.error("Failed to fetch user", err);
      }
    };

    getUser();
  }, []);

  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <Header />

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-6 space-y-10 bg-gray-50">
          {/* Hero Section */}
          <div className="relative rounded-2xl overflow-hidden shadow">
{departmentImage ? (
  <img src={departmentImage} alt="Department" />
) : null}
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <div className="text-center text-white px-4">
                <h1 className="text-4xl md:text-5xl font-bold drop-shadow-lg">
                  Bienvenue dans le Système de Gestion du Département
                </h1>
                <p className="mt-4 text-xl md:text-2xl font-light drop-shadow">
                  Suivez les charges horaires, réunions et commandes de matériel
                </p>
              </div>
            </div>
          </div>

          {/* Stat Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            <StatCard title="Enseignants" value="42" icon={<Users className="w-6 h-6 text-blue-600" />} />
            <StatCard title="Commandes" value="8 en attente" icon={<ClipboardList className="w-6 h-6 text-yellow-600" />} />
            <StatCard title="Réunions" value="3 à venir" icon={<CalendarDays className="w-6 h-6 text-green-600" />} />
            <StatCard title="Modules" value="28 planifiés" icon={<BookOpen className="w-6 h-6 text-purple-600" />} />
          </div>

          {/* Activités Récentes */}
          <div>
            <h2 className="text-xl font-semibold mb-4">Activités Récentes</h2>
            <ul className="bg-white rounded-xl shadow p-4 space-y-2">
              <ActivityItem text="Réunion planifiée pour le 5 juin" />
              <ActivityItem text="Commande de matériel validée pour M. Karim" />
              <ActivityItem text="Mise à jour des charges horaires pour L3 Info" />
            </ul>
          </div>
        </main>
      </div>
    </div>
  );
}

function StatCard({ title, value, icon }) {
  return (
    <div className="bg-white p-5 rounded-xl shadow flex items-center space-x-4">
      <div className="bg-gray-100 p-3 rounded-full">{icon}</div>
      <div>
        <p className="text-sm text-gray-500">{title}</p>
        <p className="text-lg font-semibold">{value}</p>
      </div>
    </div>
  );
}

function ActivityItem({ text }) {
  return <li className="border-b last:border-b-0 py-2 text-gray-700">{text}</li>;
}
