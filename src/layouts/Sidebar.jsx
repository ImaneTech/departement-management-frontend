import React from "react";
import { NavLink } from "react-router-dom";
import { Home, Users, Settings, FileText } from "lucide-react"; // optional icons

const navItems = [
  { label: "Dashboard", to: "/", icon: <Home size={16} /> },
  { label: "Users", to: "/users", icon: <Users size={16} /> },
  { label: "Reports", to: "/reports", icon: <FileText size={16} /> },
  { label: "Settings", to: "/settings", icon: <Settings size={16} /> },
];

const Sidebar = () => {
  return (
    <nav className="w-full bg-white shadow-sm border-t border-b border-gray-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex space-x-6 overflow-x-auto py-3">
          {navItems.map((item, index) => (
            <NavLink
              key={index}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center space-x-1 text-sm font-medium transition-colors ${
                  isActive
                    ? "text-blue-600 font-semibold"
                    : "text-gray-700 hover:text-blue-500"
                }`
              }
            >
              {item.icon}
              <span>{item.label}</span>
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Sidebar;
