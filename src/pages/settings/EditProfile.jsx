import React from "react";

const EditProfilePage = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-4xl mx-auto bg-white shadow-lg rounded-2xl p-6 relative">
        {/* Header */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6 text-center">Edit Profile</h1>

        {/* Profile Picture */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-28 h-28 bg-blue-500 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-md">
            CD
          </div>
          <button className="mt-3 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-md text-sm">
            Change Image
          </button>
        </div>

        {/* Form Sections */}
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Informations Personnelles */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Informations Personnelles</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                <input
                  type="text"
                  defaultValue="John Doe"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input
                  type="email"
                  defaultValue="john.doe@university.edu"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Phone</label>
                <input
                  type="text"
                  defaultValue="+1 234 567 890"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
            </div>
          </div>

          {/* Informations du Département */}
          <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-4">Informations du Département</h3>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Position</label>
                <input
                  type="text"
                  defaultValue="Department Head"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Department</label>
                <input
                  type="text"
                  defaultValue="Computer Science"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Office</label>
                <input
                  type="text"
                  defaultValue="Building A, Room 301"
                  className="w-full border border-gray-300 rounded-lg p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="md:col-span-2 text-center mt-8">
            <button
              type="submit"
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-md"
            >
              Enregistrer les modifications
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfilePage;
