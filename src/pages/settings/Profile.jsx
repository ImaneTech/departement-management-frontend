import React from "react";
import { Link } from "react-router-dom";

const ProfilePage = () => {
  return (
    <div className="min-h-screen  flex items-center justify-center p-6 pt-0 ">
     <div className="max-w-6xl w-full bg-white shadow-lg rounded-2xl px-8 pb-8 relative">

        {/* Edit Button */}
        <div className="absolute top-4 right-4">
          <Link to="/edit-profile">
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-md">
              Edit Profile
            </button>
          </Link>
        </div>

        {/* Header */}
        <h1 className="text-3xl font-bold text-gray-800 mb-8 text-center">My Profile</h1>

        {/* 3-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Column 1: Profile Picture & Subtitle */}
          <div className="flex flex-col items-center">
            <div className="w-28 h-28 bg-blue-600 rounded-full flex items-center justify-center text-white text-5xl font-extrabold shadow-md">
              CD
            </div>
            <div className="text-center mt-5">
              <h2 className="text-xl font-semibold text-gray-800">Chef de département</h2>
              <p className="text-gray-500">Department Head</p>
              <p className="text-gray-500">Computer Science Department</p>
            </div>
          </div>

          {/* Column 2: Personal Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-5">Personal Information</h3>
            <div className="space-y-5">
              {[
                { label: "Full Name", value: "John Doe" },
                { label: "Email", value: "john.doe@university.edu" },
                { label: "Phone", value: "+1 234 567 890" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                  <input
                    type="text"
                    value={value}
                    readOnly
                    className="w-full border border-gray-300 bg-gray-100 rounded-lg p-3 cursor-not-allowed"
                  />
                </div>
              ))}
            </div>
          </div>

          {/* Column 3: Department Information */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-5">Department Information</h3>
            <div className="space-y-5">
              {[
                { label: "Position", value: "Department Head" },
                { label: "Department", value: "Computer Science" },
                { label: "Office", value: "Building A, Room 301" },
              ].map(({ label, value }) => (
                <div key={label}>
                  <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
                  <input
                    type="text"
                    value={value}
                    readOnly
                    className="w-full border border-gray-300 bg-gray-100 rounded-lg p-3 cursor-not-allowed"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
