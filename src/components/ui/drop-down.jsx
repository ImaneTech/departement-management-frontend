import React, { useState, useRef, useEffect } from "react";

const Dropdown = ({ label, children, contentClassName = "" }) => {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef(null);

  const toggleDropdown = () => {
    setIsOpen(!isOpen);
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <div ref={dropdownRef} className="relative">
      {/* Dropdown trigger */}
      <div onClick={toggleDropdown} className="cursor-pointer">
        {label}
      </div>

      {/* Dropdown content */}
      {isOpen && (
        <div className={`absolute left-0 w-full z-10 ${contentClassName}`}>
          <div className="flex flex-col">
            {React.Children.map(children, (child) => {
              // If child is a React element, clone it and add onClick to close dropdown when clicked
              if (React.isValidElement(child)) {
                return React.cloneElement(child, {
                  onClick: (e) => {
                    // Call the original onClick if it exists
                    if (child.props.onClick) {
                      child.props.onClick(e);
                    }
                    // Close the dropdown
                    setIsOpen(false);
                  },
                });
              }
              return child;
            })}
          </div>
        </div>
      )}
    </div>
  );
};

export default Dropdown;