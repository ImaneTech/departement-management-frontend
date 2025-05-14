import React, { useState } from 'react';
import { NavLink } from 'react-router-dom';

const Dropdown = ({ label, children }) => {
  const [isOpen, setIsOpen] = useState(false);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  return (
    <div className="relative">
      {/* Dropdown button */}
      <button
        onClick={toggleDropdown}
        className="block py-2 px-4 rounded text-white hover:bg-white/20 transition-all duration-200 w-full text-left"
      >
        {label}
      </button>
      
      {/* Dropdown menu */}
      {isOpen && (
        <ul className="absolute left-0 mt-2 w-full bg-[#2E3A59] text-white shadow-lg rounded-lg z-10">
          {children}
        </ul>
      )}
    </div>
  );
};

export default Dropdown;
