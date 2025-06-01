import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';


// Auth Pages
import LoginForm from './pages/Auth/loginForm';
import RegisterForm from './pages/Auth/Register';
import Verification from './pages/Auth/Verification';
import PersonalInfo from './pages/Auth/PersonalInfo';
import PasswordSetup from './pages/Auth/PasswordSetup';
import DepartmentSelection from './pages/Auth/DepartmentSelection';
import ForgotPassword from './pages/Auth/ForgotPassword';
import ResetPassword from "./pages/Auth/ResetPassword";

// Dashboard
import Dashboard from './pages/Dashboard';


// Configuration Pages

        // Filière
              import AddFiliere from './pages/config/filiere/AddFiliere';
              import Filiere from './pages/config/filiere/Filiere';

        // Enseignant
              import AddEnseignant from './pages/config/enseignant/AddEnseignant';
              import Enseignant from './pages/config/enseignant/Enseignant';
        // Module
              import AddModule from './pages/config/module/AddModule';
              import Module from './pages/config/module/Module';

              import MultiUpload from './pages/config/MultiUpload';





// Charge Horaire
import ChargeHoraire from './pages/ChargeHoraire/ChargeHoraire';

import  GenererGroupesLocal from './pages/ChargeHoraire/GenererGroupesLocal'; 


// Commande
import CommandeAcceuil from './pages/Commande/CommandeAcceuil';
import OrderForm from './pages/Commande/OrderForm';
import ModifyOrderForm from './pages/Commande/modifyOrder';
import OrderDetails from './pages/Commande/OrderDetails';



// Réunion
import ReunionAcceuil from './pages/Reunion/ReunionAccueil';
import CreeReunion from './pages/Reunion/CreeReunion';
import ListeReunions from './pages/Reunion/listeDetailReunion';
import CreePV from './pages/Reunion/CreePV';
import ReunionADD from './pages/Reunion/ReunionADD';



function App() {
  return (
    <Router>
      <div className="app">
        <Routes>
          {/* Auth Routes */}
          <Route path="/login" element={<LoginForm />} />
              <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/verify-code" element={<Verification />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/personal-info" element={<PersonalInfo />} />
          <Route path="/password" element={<PasswordSetup />} />
          <Route path="/department" element={<DepartmentSelection />} />

          {/* Dashboard */}
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<Dashboard />} />


          {/* Config Routes */}

          <Route path="/upload" element={<MultiUpload />} />
          
              {/* Filiere */}
              <Route path="/filiere" element={<Filiere />} />
              <Route path="/add-filiere" element={<AddFiliere />} />
          
              {/* Enseignant */}
              <Route path="/enseignant" element={<Enseignant />} />
              <Route path="/add-enseignant" element={<AddEnseignant />} />
          
              {/* Module */}  
              <Route path="/module" element={<Module />} />
              <Route path="/add-module" element={<AddModule />} />


          
      
          {/* Charge Horaire */}
          <Route path="/charge-horaire" element={<ChargeHoraire />} />

          <Route path="/GenererGroupesLocal" element={< GenererGroupesLocal />} />



          {/* Commande */}
          <Route path="/orders" element={<CommandeAcceuil />} />
        <Route path="/create-commande" element={<OrderForm/>} />
       
    

          {/* Réunions */}
          <Route path="/reunions" element={<ReunionAcceuil />} />
          <Route path="/Reunion" element={<CreeReunion />} />
          <Route path="/DetailReunion/:id" element={<ListeReunions />} />

             <Route path="/PV/:id" element={<CreePV />} />
              <Route path="/AddReunion" element={<ReunionADD />} />
          
        </Routes>
      </div>
    </Router>
  );
}

export default App;
