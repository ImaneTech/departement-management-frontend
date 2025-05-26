import React from "react";
import logo from "../assets/logo-usms.png";
import { NavLink } from "react-router-dom";
import Dropdown from "../components/ui/drop-down";
import { 
  LayoutDashboard, 
  Clock, 
  ShoppingCart, 
  Users, 
  Settings, 
  ChevronDown, 
  ChevronRight, 
  BookOpen,
  GraduationCap,
  UserPlus
} from 'lucide-react';

const Sidebar = () => {
  return (
<aside className="w-56 bg-[#2E3A59] text-white flex flex-col min-h-screen shadow-lg">
  <div className="p-5 text-left border-b border-white/20 flex flex-col items-start">
    <img src={logo} alt="Logo" className="mx-auto mb-3 w-14 h-14" />
    <p className="text-sm font-bold leading-tight">
      Faculté des Sciences et Techniques – Béni Mellal
    </p>
  </div>

  <div className="flex items-start justify-start px-3 py-2">
    <nav className="flex-1 pb-4 space-y-1 w-full">
      <NavLink
        to="/dashboard"
        className={({ isActive }) =>
          `flex items-center py-2 px-3 rounded-md hover:bg-white/10 transition-all duration-200 ${
            isActive ? "bg-blue-600/40 text-white font-medium" : "text-white/90"
          }`
        }
      >
        <LayoutDashboard size={18} className="mr-2" />
        <span>Tableau de bord</span>
      </NavLink>

      <NavLink
        to="/charge-horaire"
        className={({ isActive }) =>
          `flex items-center py-2 px-3 rounded-md hover:bg-white/10 transition-all duration-200 ${
            isActive ? "bg-blue-600/40 text-white font-medium" : "text-white/90"
          }`
        }
      >
        <Clock size={18} className="mr-2" />
        <span>Charge d'Horaire</span>
      </NavLink>

      <NavLink
        to="/orders"
        className={({ isActive }) =>
          `flex items-center py-2 px-3 rounded-md hover:bg-white/10 transition-all duration-200 ${
            isActive ? "bg-blue-600/40 text-white font-medium" : "text-white/90"
          }`
        }
      >
        <ShoppingCart size={18} className="mr-2" />
        <span>Commandes</span>
      </NavLink>

      <NavLink
        to="/reunions"
        className={({ isActive }) =>
          `flex items-center py-2 px-3 rounded-md hover:bg-white/10 transition-all duration-200 ${
            isActive ? "bg-blue-600/40 text-white font-medium" : "text-white/90"
          }`
        }
      >
        <Users size={18} className="mr-2" />
        <span>Réunions</span>
      </NavLink>

      <Dropdown 
        label={
          <div className="flex items-center py-2 px-3 rounded-md hover:bg-white/10 text-white/90 transition-all duration-200 w-full">
            <Settings size={18} className="mr-2" />
            <span className="flex-1 text-left">Configuration</span>
            <ChevronDown size={16} className="text-white/70" />
          </div>
        }
        contentClassName="bg-[#232d49] rounded-md py-1 mt-1 shadow-lg border border-white/10"
      >
        <NavLink
          to="/filiere"
          className={({ isActive }) => `
            flex items-center px-4 py-2 text-white/90 hover:bg-blue-600/30 transition-all
            ${isActive ? "bg-blue-600/20 text-white" : ""}
          `}
        >
          <GraduationCap size={16} className="mr-2 opacity-80" />
          <span>Filière</span>
        </NavLink>

        <NavLink
          to="/add-enseignant" 
          className={({ isActive }) => `
            flex items-center px-4 py-2 text-white/90 hover:bg-blue-600/30 transition-all
            ${isActive ? "bg-blue-600/20 text-white" : ""}
          `}
        >
          <UserPlus size={16} className="mr-2 opacity-80" />
          <span>Enseignant</span>
        </NavLink>

        <NavLink
          to="/add-module"
          className={({ isActive }) => `
            flex items-center px-4 py-2 text-white/90 hover:bg-blue-600/30 transition-all
            ${isActive ? "bg-blue-600/20 text-white" : ""}
          `}
        >
          <BookOpen size={16} className="mr-2 opacity-80" />
          <span>Module</span>
        </NavLink>
      </Dropdown>
    </nav>
  </div>
</aside>



  );
};

export default Sidebar;