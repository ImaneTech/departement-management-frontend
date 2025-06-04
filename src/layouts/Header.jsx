import React, { useState, useEffect, useRef } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  LayoutDashboard,
  Clock,
  ShoppingCart,
  Users,
  Settings,
  ChevronDown,
  GraduationCap,
  UserPlus,
  BookOpen,
  User,
  LogOut,
  Settings2,
  Calendar,
} from "lucide-react";
import LogoFst from "../assets/logo_fst.png";

const Header = () => {
  const [openDropdown, setOpenDropdown] = useState(false);
  const [openProfileDropdown, setOpenProfileDropdown] = useState(false);
  const [openReunionDropdown, setOpenReunionDropdown] = useState(false);

  // Refs for dropdown containers
  const configRef = useRef(null);
  const profileRef = useRef(null);
  const reunionRef = useRef(null);

  useEffect(() => {
    function handleClickOutside(event) {
      // If click is outside configuration dropdown
      if (configRef.current && !configRef.current.contains(event.target)) {
        setOpenDropdown(false);
      }
      // If click is outside profile dropdown
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setOpenProfileDropdown(false);
      }
      // If click is outside reunion dropdown
      if (reunionRef.current && !reunionRef.current.contains(event.target)) {
        setOpenReunionDropdown(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const navItemClass = (isActive) =>
    `flex items-center py-1.5 px-2.5 rounded-md hover:bg-[#f7aa2a] transition-all duration-200 ${
      isActive ? "bg-[#107aa0] text-white font-medium" : "text-white/90"
    }`;

  const dropdownLinkClass = (isActive) =>
    `flex items-center px-4 py-2 text-white/90 hover:bg-[#f7aa2a] transition-all ${
      isActive ? "bg-[#107aa0] text-white" : ""
    }`;

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-[#102a43] shadow-md">
      <div className="max-w-screen-xl mx-auto px-4 py-3 flex items-center">
        {/* Logo with padding-left and margin-right */}
        <Link to="/" className="flex items-center pl-6 mr-8">
          <img
            src={LogoFst}
            alt="logo fst"
            className="h-10 w-auto transform scale-125"
          />
        </Link>

        {/* Single nav container with all nav items including configuration & profile dropdown */}
        <nav className="flex gap-3 items-center text-white font-medium ml-auto">
          <NavLink
            to="/dashboard"
            className={({ isActive }) => navItemClass(isActive)}
          >
            <LayoutDashboard size={16} className="mr-2" />
            Tableau de bord
          </NavLink>
          <NavLink
            to="/charge-horaire"
            className={({ isActive }) => navItemClass(isActive)}
          >
            <Clock size={16} className="mr-2" />
            Charge d'Horaire
          </NavLink>
          <NavLink
            to="/orders"
            className={({ isActive }) => navItemClass(isActive)}
          >
            <ShoppingCart size={16} className="mr-2" />
            Commandes
          </NavLink>

          {/* Réunions Dropdown */}
          <div className="relative" ref={reunionRef}>
            <button
              onClick={() => {
                setOpenReunionDropdown(!openReunionDropdown);
                setOpenDropdown(false);
                setOpenProfileDropdown(false);
              }}
              className="flex items-center py-1.5 px-2.5 rounded-md hover:bg-[#f7aa2a] text-white/90 transition-all duration-200"
            >
              <Users size={16} className="mr-2" />
              Réunions
              <ChevronDown size={14} className="ml-1 text-white/70" />
            </button>

            {openReunionDropdown && (
              <div className="absolute right-0 mt-2 bg-[#102a43] rounded-md py-1 shadow-lg border border-white/10 z-50 w-48">
                <NavLink
                  to="/reunions/mes-reunions"
                  className={({ isActive }) => dropdownLinkClass(isActive)}
                >
                  <Calendar size={14} className="mr-2 opacity-80" />
                  Mes réunions
                </NavLink>
                <NavLink
                  to="/reunions/externes"
                  className={({ isActive }) => dropdownLinkClass(isActive)}
                >
                  <Users size={14} className="mr-2 opacity-80" />
                  Réunions externes
                </NavLink>
              </div>
            )}
          </div>

          {/* Configuration Dropdown */}
          <div className="relative" ref={configRef}>
            <button
              onClick={() => {
                setOpenDropdown(!openDropdown);
                setOpenProfileDropdown(false);
                setOpenReunionDropdown(false);
              }}
              className="flex items-center py-1.5 px-2.5 rounded-md hover:bg-[#f7aa2a] text-white/90 transition-all duration-200"
            >
              <Settings size={16} className="mr-2" />
              Configuration
              <ChevronDown size={14} className="ml-1 text-white/70" />
            </button>

            {openDropdown && (
              <div className="absolute right-0 mt-2 bg-[#102a43] rounded-md py-1 shadow-lg border border-white/10 z-50">
                <NavLink
                  to="/filiere"
                  className={({ isActive }) => dropdownLinkClass(isActive)}
                >
                  <GraduationCap size={14} className="mr-2 opacity-80" />
                  Filière
                </NavLink>
                <NavLink
                  to="/enseignant"
                  className={({ isActive }) => dropdownLinkClass(isActive)}
                >
                  <UserPlus size={14} className="mr-2 opacity-80" />
                  Enseignant
                </NavLink>
                <NavLink
                  to="/module"
                  className={({ isActive }) => dropdownLinkClass(isActive)}
                >
                  <BookOpen size={14} className="mr-2 opacity-80" />
                  Module
                </NavLink>
              </div>
            )}
          </div>

          {/* Profile Dropdown */}
          <div className="relative" ref={profileRef}>
            <button
              onClick={() => {
                setOpenProfileDropdown(!openProfileDropdown);
                setOpenDropdown(false);
                setOpenReunionDropdown(false);
              }}
              className="flex items-center py-1.5 px-2.5 rounded-md hover:bg-[#f7aa2a] text-white/90 transition-all duration-200"
            >
              <User size={16} className="mr-2" />
              Profile
              <ChevronDown size={14} className="ml-1 text-white/70" />
            </button>

            {openProfileDropdown && (
              <div className="absolute right-0 mt-2 bg-[#102a43] rounded-md py-1 shadow-lg border border-white/10 z-50 w-40">
                <NavLink
                  to="/profile"
                  className={({ isActive }) => dropdownLinkClass(isActive)}
                >
                  <User size={14} className="mr-2 opacity-80" />
                  Mon profil
                </NavLink>
                <NavLink
                  to="/parametre"
                  className={({ isActive }) => dropdownLinkClass(isActive)}
                >
                  <Settings2 size={14} className="mr-2 opacity-80" />
                  Paramètre
                </NavLink>
                <NavLink
                  to="/logout"
                  className={({ isActive }) => dropdownLinkClass(isActive)}
                >
                  <LogOut size={14} className="mr-2 opacity-80" />
                  Déconnexion
                </NavLink>
              </div>
            )}
          </div>
        </nav>
      </div>
    </header>
  );
};

export default Header;
