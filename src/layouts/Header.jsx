import React, { useState } from 'react';
import { Bell, ChevronDown, User, LogOut, Settings, HelpCircle } from 'lucide-react';

export default function Header() {
  const [showNotifications, setShowNotifications] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  
  const toggleNotifications = () => {
    setShowNotifications(!showNotifications);
    if (showUserMenu) setShowUserMenu(false);
  };
  
  const toggleUserMenu = () => {
    setShowUserMenu(!showUserMenu);
    if (showNotifications) setShowNotifications(false);
  };
  
  return (
    <div className="w-full bg-white shadow-md">
      {/* Top Navigation Bar */}
      <div className="flex justify-between items-center px-6 py-3 border-b border-gray-200">
        <div className="flex items-center">
          <div className="text-gray-800 font-medium text-lg">
            Faculté des Sciences et Techniques - Béni Mellal
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Notification Bell with badge */}
          <div className="relative">
            <button 
              onClick={toggleNotifications}
              className="p-2 rounded-full hover:bg-gray-100 text-gray-700 relative transition-colors"
            >
              <Bell size={22} />
              <span className="absolute top-1 right-1 bg-red-500 text-white text-xs w-4 h-4 flex items-center justify-center rounded-full">3</span>
            </button>
            
            {/* Notification dropdown */}
            {showNotifications && (
              <div className="absolute right-0 mt-2 w-80 bg-white rounded-md shadow-lg py-1 z-10 border border-gray-200">
                <div className="px-4 py-2 border-b border-gray-100">
                  <h3 className="font-medium text-gray-800">Notifications</h3>
                </div>
                <div className="max-h-64 overflow-y-auto">
                  <div className="px-4 py-3 hover:bg-gray-50 border-b border-gray-100 cursor-pointer">
                    <p className="text-sm text-gray-800 font-medium">Nouvelle affectation disponible</p>
                    <p className="text-xs text-gray-500 mt-1">Il y a 2 heures</p>
                  </div>
                  <div className="px-4 py-3 hover:bg-gray-50 border-b border-gray-100 cursor-pointer">
                    <p className="text-sm text-gray-800 font-medium">Rappel: Réunion du département</p>
                    <p className="text-xs text-gray-500 mt-1">Il y a 1 jour</p>
                  </div>
                  <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer">
                    <p className="text-sm text-gray-800 font-medium">Nouveau message de l'administration</p>
                    <p className="text-xs text-gray-500 mt-1">Il y a 3 jours</p>
                  </div>
                </div>
                <div className="px-4 py-2 border-t border-gray-100">
                  <a href="#" className="text-blue-500 text-sm hover:text-blue-600">Voir toutes les notifications</a>
                </div>
              </div>
            )}
          </div>
          
          {/* User profile dropdown */}
          <div className="relative">
            <button 
              onClick={toggleUserMenu}
              className="flex items-center gap-2 py-1 px-2 rounded hover:bg-gray-100 transition-colors"
            >
              <div className="h-8 w-8 bg-blue-100 rounded-full flex items-center justify-center text-blue-700">
                <User size={18} />
              </div>
              <span className="text-gray-800 font-medium text-sm hidden md:block">Professeur X</span>
              <ChevronDown size={16} className="text-gray-500" />
            </button>
            
            {showUserMenu && (
              <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-10 border border-gray-200">
                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2">
                  <User size={16} />
                  <span>Mon profil</span>
                </a>
                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2">
                  <Settings size={16} />
                  <span>Paramètres</span>
                </a>
                <a href="#" className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 flex items-center gap-2">
                  <HelpCircle size={16} />
                  <span>Aide</span>
                </a>
                <div className="border-t border-gray-100 my-1"></div>
                <button className="w-full text-left block px-4 py-2 text-sm text-red-600 hover:bg-gray-100 flex items-center gap-2">
                  <LogOut size={16} />
                  <span>Se déconnecter</span>
                </button>
              </div>
            )}
          </div>
          
          {/* Logout button */}
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded text-sm transition-colors flex items-center gap-1">
            <LogOut size={16} />
            <span>Se déconnecter</span>
          </button>
        </div>
      </div>
    </div>
  );
}