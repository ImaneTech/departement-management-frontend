import React from "react";
import logo from "../assets/logo-usms.png";
import { NavLink } from "react-router-dom";
import Dropdown from "../components/ui/drop-down";

const Sidebar = () => {
  return (
    <aside className="w-64 bg-[#2E3A59] text-white flex flex-col sm:block">
      <div className="p-6 text-center border-b border-white/20">
        <img src={logo} alt="Logo" className="mx-auto mb-2 w-12 h-12" />
        <p className="text-sm font-bold">
          Faculté des Sciences et Techniques – Béni Mellal
        </p>
      </div>
      <nav className="flex-1 p-4 space-y-2">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `block py-2 px-4 rounded hover:bg-white/20 transition-all duration-200 ${
              isActive ? "bg-white/30" : ""
            }`
          }
        >
          {" "}
          Tableau de bord
        </NavLink>

        <NavLink
          to="/charge-horaire"
          className={({ isActive }) =>
            `block py-2 px-4 rounded hover:bg-white/20 transition-all duration-200 ${
              isActive ? "bg-white/30" : ""
            }`
          }
        >
          Charge d'Horaire
        </NavLink>
        <NavLink
          to="/commandes"
          className={({ isActive }) =>
            `block py-2 px-4 rounded hover:bg-white/20 transition-all duration-200 ${
              isActive ? "bg-white/30" : ""
            }`
          }
        >
          Commandes
        </NavLink>
        <NavLink
          to="/reunions"
          className={({ isActive }) =>
            `block py-2 px-4 rounded hover:bg-white/20 transition-all duration-200 ${
              isActive ? "bg-white/30" : ""
            }`
          }
        >
          Réunions
        </NavLink>
        {/* Configuration Dropdown */}
        <Dropdown label="Configuration">
          <li>
            <NavLink
              to="/config/filiere"
              className="block px-4 py-2 text-white hover:bg-white/30"
            >
              Filière
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/config/enseignant"
              className="block px-4 py-2 text-white hover:bg-white/30"
            >
              Enseignant
            </NavLink>
          </li>
          <li>
            <NavLink
              to="/config/module"
              className="block px-4 py-2 text-white hover:bg-white/30"
            >
              Module
            </NavLink>
          </li>
        </Dropdown>

        <NavLink
          to="/parametres"
          className={({ isActive }) =>
            `block py-2 px-4 rounded hover:bg-white/20 transition-all duration-200 ${
              isActive ? "bg-white/30" : ""
            }`
          }
        >
          Paramètres
        </NavLink>
      </nav>
    </aside>
  );
};

export default Sidebar;
