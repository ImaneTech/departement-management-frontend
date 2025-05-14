import React from 'react';
import { BrowserRouter as Router, Route, Routes, Navigate } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import AddFiliereForm from './pages/AddFiliereForm';
import Signup from './pages/signup';
import AjouterEnseignant from './pages/AjouterEnseignant';
import AjouterModule from './pages/ajouterModule';
import CreeReunion from './pages/CreeReunion';

function App() {
  return (
    <Router>
      <div className="flex">
        <div className="flex-1">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={<Dashboard />} />

            <Route path="/add-filiere" element={<AddFiliereForm />} />
            <Route path="/signup" element={<Signup />} />

             <Route path="/Module" element={<AjouterModule />} />
           <Route path="/Enseignent" element={<AjouterEnseignant />} />
             <Route path="/Reunion" element={<CreeReunion />} />

          </Routes>
        </div>
      </div>
    </Router>


  );
}

export default App;
