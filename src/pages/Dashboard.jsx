import React, { useEffect, useState } from "react";
import { CalendarDays, Users, ClipboardList, BookOpen, Plus, Trash2, Edit, Users2, MapPin } from "lucide-react";
import { fetchCurrentUser } from "../services/authservice";
import defaultImg from "../assets/default.jpg"; 
import electriqueImg from  "../assets/couv-electronique.jpg";
import  mathsImg from "../assets/maths.jpg";
import langueImg from "../assets/couverture-langue.jpg";
import chimieImg from "../assets/chemistry.png";
import informatiqueImg from "../assets/informatique.jpg";
import mecaniqueImg from "../assets/mecanique.png";
import physiqueImg from "../assets/physique.png";
import terreImg from "../assets/terre.jpg";
import vieImg from "../assets/chimestry.jpg"; 
import { fetchRecentActivities } from "../services/activityService";
import { fetchUpcomingMeetings, fetchDashboardCounts } from "../services/meetingService";
import { fetchOrdersCount } from "../services/Orderservice";
import { fetchTeachersCount } from "../services/enseignantService";
import { fetchFilieresCount } from "../services/filiereService";

const API_URL = process.env.REACT_APP_API_URL;

const departmentImages = {
  1:physiqueImg, // department with id=1
  2:informatiqueImg, // department with id=2
  3:mathsImg, // department with id=3
  4:langueImg, // department with id=4
  5:mecaniqueImg, // department with id=5
  6:vieImg, // department with id=6
  7:terreImg, // department with id=7
  8: electriqueImg,  // department with id=8
  9:terreImg, // department with id=9

};
const departmentNames = {
  1: "Physique",
  2: "informatique",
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
  const [recentActivities, setRecentActivities] = useState([]);
  const [upcomingMeetings, setUpcomingMeetings] = useState([]);
  const [ordersCount, setOrdersCount] = useState(0);
  const [teachersCount, setTeachersCount] = useState(0);
  const [filieresCount, setFilieresCount] = useState(0);
  const [meetingsCount, setMeetingsCount] = useState(0);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("access_token");

        if (!token) {
          throw new Error("Aucun token trouvé");
        }

        const response = await fetch(`${API_URL}/me`, {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          credentials: "include", 
        });


        if (!response.ok) {
          throw new Error(`Erreur lors de la récupération de l'utilisateur: ${response.status} ${response.statusText}`);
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

  useEffect(() => {
    const loadRecentActivities = async () => {
      try {
        const activities = await fetchRecentActivities();
        setRecentActivities(activities);
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    };

    loadRecentActivities();
  }, []);

  useEffect(() => {
    const loadUpcomingMeetings = async () => {
      try {
        const meetings = await fetchUpcomingMeetings();
        setUpcomingMeetings(meetings);
      } catch (err) {
        console.error(err);
        setError(err.message);
      }
    };

    loadUpcomingMeetings();
  }, []);

  useEffect(() => {
    const loadMeetingsCount = async () => {
      try {
        const data = await fetchDashboardCounts();
        setMeetingsCount(data);
      } catch (err) {
        console.error('Erreur lors du chargement du nombre de réunions:', err);
        setMeetingsCount(0);
      }
    };
  
    loadMeetingsCount();
  }, []);

  useEffect(() => {
    const loadOrdersCount = async () => {
      try {
        const count = await fetchOrdersCount();
        setOrdersCount(count);
      } catch (err) {
        console.error('Erreur lors du chargement du nombre de commandes:', err);
        setOrdersCount(0); 
      }
    };
    loadOrdersCount();
  }, []);

  useEffect(() => {
    const loadTeachersCount = async () => {
      try {
        const count = await fetchTeachersCount();
        setTeachersCount(count);
      } catch (err) {
        console.error('Erreur lors du chargement du nombre d\'enseignants:', err);
        setTeachersCount(0);
      }
    };
    loadTeachersCount();
  }, []);

  useEffect(() => {
    const loadFilieresCount = async () => {
      try {
        const count = await fetchFilieresCount();
        setFilieresCount(count);
      } catch (err) {
        console.error('Erreur lors du chargement du nombre de filières:', err);
        setFilieresCount(0);
      }
    };
    loadFilieresCount();
  }, []);

  return (
    <div className="min-h-screen p-4 bg-gray-50">
      {/* Department Image and Welcome Section at the very top */}
      <div className="relative rounded-2xl overflow-hidden shadow-lg w-full max-w-6xl mx-auto h-64 mb-6">
        <img
          src={departmentImage}
          alt={departmentNames[user?.departmentId] || "Département"}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center p-4 text-center">
          <div className="text-white">
            <h1 className="text-3xl md:text-5xl font-bold drop-shadow-lg">
              Bienvenue au Département {user?.departmentId ? departmentNames[user.departmentId] : ""}
            </h1>
            <p className="mt-3 text-xl md:text-2xl font-light drop-shadow">
              Gérez votre charge horaire, réunions et commandes.
            </p>
          </div>
        </div>
      </div>

      {/* Stat Cards below the image */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 w-full max-w-6xl mx-auto mb-6">
        <StatCard
          title="Commandes en cours"
          value={ordersCount}
          icon={<ClipboardList className="w-5 h-5 text-purple-600" />}
          iconBg="bg-purple-100"
        />
        <StatCard
          title="Réunions à Venir"
          value={meetingsCount}
          icon={<CalendarDays className="w-5 h-5 text-orange-600" />}
          iconBg="bg-orange-100"
        />
        <StatCard
          title="Enseignants"
          value={teachersCount}
          icon={<Users className="w-5 h-5 text-blue-600" />}
          iconBg="bg-blue-100"
        />
        <StatCard
          title="Filières"
          value={filieresCount}
          icon={<BookOpen className="w-5 h-5 text-green-600" />}
          iconBg="bg-green-100"
        />
      </div>

      {/* Two-column layout for Recent Activity and Quick Status/Upcoming Events */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 w-full max-w-6xl mx-auto">
      {/* Activité Récente */}
      <div className="bg-white p-6 rounded-2xl shadow-lg h-full">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Activités récentes</h2>
        <ul className="space-y-3">
          {recentActivities.length > 0 ? (
            recentActivities.map((activity, index) => (
              <ActivityItem
                key={index}
                description={activity.description}
                time={activity.time}
              />
            ))
          ) : (
            <li className="text-gray-500 text-center py-4">Aucune activité récente</li>
          )}
        </ul>
      </div>

      {/* Réunions à Venir */}
      <div className="bg-white p-6 rounded-2xl shadow-lg h-full">
        <h2 className="text-xl font-semibold mb-4 text-gray-800">Réunions à Venir</h2>
        <ul className="space-y-3">
          {upcomingMeetings.length > 0 ? (
            upcomingMeetings.map((meeting, index) => (
              <MeetingItem
                key={index}
                title={meeting.sujet}
                date={new Date(meeting.date).toLocaleDateString('fr-FR', {
                  day: 'numeric',
                  month: 'long',
                  year: 'numeric'
                })}
                time={meeting.heure}
                location={meeting.lieu}
              />
            ))
          ) : (
            <li className="text-gray-500 text-center py-4">Aucune réunion prévue</li>
          )}
        </ul>
      </div>
    </div>
    </div>
  );
}

function StatCard({ title, value, icon, iconBg }) {
  return (
    <div className="bg-white p-4 rounded-2xl shadow flex flex-col space-y-1">
      <div className="flex justify-between items-center mb-1">
        <p className="text-sm text-gray-500 font-medium">{title}</p>
        <div className={`p-2 rounded-full ${iconBg}`}>
          {icon}
        </div>
      </div>
      <p className="text-xl font-bold text-gray-900">{value}</p>
    </div>
  );
}

function ActivityItem({ description, time }) {
  // Fonction pour déterminer l'icône en fonction de la description
  const getActivityIcon = (description) => {
    // Vérification de sécurité pour description
    if (!description) {
      return <ClipboardList className="w-5 h-5 text-gray-500" />;
    }

    const desc = description.toLowerCase();
    
    // Filière
    if (desc.includes('filière') || desc.includes('filiere')) {
      return <BookOpen className="w-5 h-5 text-blue-500" />;
    }
    
    // Enseignant
    if (desc.includes('enseignant') || desc.includes('professeur')) {
      return <Users className="w-5 h-5 text-green-500" />;
    }
    
    // Réunion
    if (desc.includes('réunion') || desc.includes('reunion')) {
      return <CalendarDays className="w-5 h-5 text-purple-500" />;
    }
    
    // Commande
    if (desc.includes('commande')) {
      return <ClipboardList className="w-5 h-5 text-orange-500" />;
    }
    
    // Statut
    if (desc.includes('statut')) {
      return <ClipboardList className="w-5 h-5 text-yellow-500" />;
    }
    
    // Ajout
    if (desc.includes('ajout') || desc.includes('créé') || desc.includes('cree')) {
      return <Plus className="w-5 h-5 text-green-500" />;
    }
    
    // Suppression
    if (desc.includes('supprim') || desc.includes('suppression')) {
      return <Trash2 className="w-5 h-5 text-red-500" />;
    }
    
    // Modification
    if (desc.includes('modif') || desc.includes('mise à jour') || desc.includes('mise a jour')) {
      return <Edit className="w-5 h-5 text-blue-500" />;
    }
    
    // Par défaut
    return <ClipboardList className="w-5 h-5 text-gray-500" />;
  };

  // Fonction pour formater la date
  const formatDate = (dateString) => {
    // Vérification de sécurité pour dateString
    if (!dateString) {
      return "Date inconnue";
    }

    const date = new Date(dateString);
    const now = new Date();
    const diffInSeconds = Math.floor((now - date) / 1000);

    if (diffInSeconds < 60) {
      return "à l'instant";
    } else if (diffInSeconds < 3600) {
      const minutes = Math.floor(diffInSeconds / 60);
      return `il y a ${minutes} minute${minutes > 1 ? 's' : ''}`;
    } else if (diffInSeconds < 86400) {
      const hours = Math.floor(diffInSeconds / 3600);
      return `il y a ${hours} heure${hours > 1 ? 's' : ''}`;
    } else if (diffInSeconds < 604800) {
      const days = Math.floor(diffInSeconds / 86400);
      return `il y a ${days} jour${days > 1 ? 's' : ''}`;
    } else {
      return date.toLocaleDateString('fr-FR', {
        day: 'numeric',
        month: 'long',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
      });
    }
  };

  return (
    <li className="flex items-start space-x-3 py-2 border-b border-gray-200 last:border-b-0 min-h-[45px]">
      <div className="flex-shrink-0 mt-1">
        {getActivityIcon(description)}
      </div>
      <div className="flex-grow py-1">
        <p className="text-sm text-gray-800">{description || "Activité sans description"}</p>
        <p className="text-xs text-gray-500 mt-0.5">{formatDate(time)}</p>
      </div>
    </li>
  );
}

function StatusItem({ label, value, color }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-200 last:border-b-0">
      <p className="text-gray-700">{label}</p>
      <span className={`px-3 py-1 text-sm font-semibold text-white rounded-full ${color}`}>
        {value}
      </span>
    </div>
  );
}

// Nouveau composant pour les réunions
function MeetingItem({ title, date, time, location }) {
  return (
    <li className="flex items-start space-x-3 py-2 border-b border-gray-200 last:border-b-0 min-h-[60px]">
      <div className="flex-shrink-0 mt-1">
        <Users2 className="w-5 h-5 text-purple-500" />
      </div>
      <div className="flex-grow py-1">
        <p className="text-sm text-gray-800">{title}</p>
        <p className="text-xs text-gray-500 mt-0.5 flex items-center">
          <span>{date} à {time}</span>
          {location && <span className="ml-2 flex items-center"><MapPin className="w-4 h-4 mr-1" />{location}</span>}
        </p>
      </div>
    </li>
  );
}
