import React from 'react';
import { FiPhone, FiMail, FiMapPin } from 'react-icons/fi';

const FooterBottom = () => {
  const iconClass = 'text-[#f7aa2a] inline-block mr-1';

  return (
    <footer className="w-full bg-[#102a43] text-white text-xs py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        {/* Contact Info */}
        <div className="text-center md:text-left flex flex-col md:flex-row md:items-center flex-wrap gap-y-1 gap-x-4">
          <span className="flex items-center">
            <FiPhone className={iconClass} /> +212 (0) 523 48 51 12/22/82
          </span>
          <span className="hidden md:inline">|</span>

          <span className="flex items-center">
            <FiMail className={iconClass} /> fstbm@usms.ma
          </span>
          <span className="hidden md:inline">|</span>

          <span className="flex items-center">
            <FiMapPin className={iconClass} /> Campus Mghilla, BP 523, 23000 Béni Mellal
          </span>
        </div>

        {/* Copyright on right */}
        <div className="text-center md:text-right">
          © 2025 Faculté des Sciences et Techniques - Université Sultan Moulay Slimane
        </div>
      </div>
    </footer>
  );
};

export default FooterBottom;
