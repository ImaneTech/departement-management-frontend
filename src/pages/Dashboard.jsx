import React, { useEffect, useState } from "react";
import { CalendarDays, Users, ClipboardList, BookOpen } from "lucide-react";
import { fetchCurrentUser } from "../services/authservice";
import defaultImg from "../assets/default.jpg"; 
import electriqueImg from  "../assets/couv-electronique.jpg";
import  mathsImg from "../assets/maths.jpg";
import langueImg from "../assets/couverture-langue.jpg";
import chimieImg from "../assets/couverture-chimie.jpg";
import informatiqueImg from "../assets/informatiquee.jpg";
import mecaniqueImg from "../assets/couvert-mecanique.jpg";
import physiqueImg from "../assets/physique-lg.jpg";
import terreImg from "../assets/couv-terre.jpg";
import vieImg from "../assets/cou-vie.jpg"; 


const departmentImages = {
  1:physiqueImg, // department with id=1
  2:informatiqueImg, // department with id=2
  3:mathsImg, // department with id=3
  4:langueImg, // department with id=4
  5:mecaniqueImg, // department with id=5
  6:vieImg, // department with id=6
  7:terreImg, // department with id=7
  8: electriqueImg,  // department with id=8
  9:chimieImg, // department with id=9

};
const departmentNames = {
  1: "Physique",
  2: "Informatique",
  3: "Mathématiques",
  4: "Langue et Communication",
  5: "Mécanique",
  6: "Sciences de la Vie",
  7: "Chimie et Environnement",
  8: "Électrique",
  9:"Science de la Terre",
};


export default function Dashboard() {
 const [user, setUser] = useState(null);
  const [departmentImage, setDepartmentImage] = useState(defaultImg);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("access_token");

        if (!token) {
          throw new Error("No token found");
        }

        const response = await fetch(`http://localhost:8080/api/me`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          credentials: "include", 
        });


        if (!response.ok) {
          throw new Error(`Failed to fetch user: ${response.status} ${response.statusText}`);
        }

        const data = await response.json();
        setUser(data);

        // Set department image if available
       const deptId = data.departmentId;
setDepartmentImage(deptId ? departmentImages[deptId] : defaultImg);

      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    };

    fetchUser();
  }, []);
return (
  <div className="min-h-screen p-6 max-w-7xl mx-auto flex flex-col items-center">

    {/* Bigger Image centered at top */}
    <div className="relative rounded-2xl overflow-hidden shadow w-full max-w-6xl min-h-[600px] flex items-center justify-center mb-10">
      <img
        src={departmentImage}
        alt={departmentNames[user?.departmentId] || "Departement"}
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-6 text-center">
        <div className="text-white">
       <h1 className="text-4xl md:text-5xl font-bold drop-shadow-lg">
  Bienvenue dans le Système de Gestion du Département&nbsp;
  {user?.departmentId ? `${departmentNames[user.departmentId]}` : ""}
</h1>
          <p className="mt-4 text-xl md:text-2xl font-light drop-shadow">
            Suivez les charges horaires, réunions et commandes de matériel
          </p>
        </div>
      </div>
    </div>

    {/* Stat Cards in one line, centered below image */}
    <div className="grid grid-cols-4 gap-6 w-full max-w-5xl">
      <StatCard
        title="Enseignants"
        value="42"
        icon={<Users className="w-6 h-6 text-blue-600" />}
      />
      <StatCard
        title="Commandes"
        value="8 en attente"
        icon={<ClipboardList className="w-6 h-6 text-yellow-600" />}
      />
      <StatCard
        title="Réunions"
        value="3 à venir"
        icon={<CalendarDays className="w-6 h-6 text-green-600" />}
      />
      <StatCard
        title="Modules"
        value="28 planifiés"
        icon={<BookOpen className="w-6 h-6 text-purple-600" />}
      />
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
