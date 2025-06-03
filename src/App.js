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
              import FiliereList from './pages/config/filiere/Filiere';
              import EditFiliere from './pages/config/filiere/EditFiliere';
              import ViewFiliere from './pages/config/filiere/ViewFiliere';
              import ImportFilieres from './pages/config/filiere/ImportFilieres';

        // Enseignant
              import AddEnseignant from './pages/config/enseignant/AddEnseignant';
              import EnseignantList from './pages/config/enseignant/Enseignant';
              import EditEnseignant from './pages/config/enseignant/EditEnseignant';
              import ViewEnseignant from './pages/config/enseignant/ViewEnseignant';
              import ImportEnseignants from './pages/config/enseignant/ImportEnseignants';
        // Module
              import AddModule from './pages/config/module/AddModule';
              import ModuleList from './pages/config/module/Module';
              import EditModule from './pages/config/module/EditModule';
              import ViewModule from './pages/config/module/ViewModule';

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
import ListePVPage from './pages/Reunion/ListePVPage';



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
          
          {/* Filiere Pages */}
          <Route path="/filiere" element={<FiliereList />} />
          <Route path="/filiere/:id" element={<ViewFiliere />} />
          <Route path="/edit-filiere/:id" element={<EditFiliere />} />
          <Route path="/add-filiere" element={<AddFiliere />} />
          <Route path="/import-filieres" element={<ImportFilieres />} />

          {/* Module Routes */}
          <Route path="/module" element={<ModuleList />} />
          <Route path="/module/:id" element={<ViewModule />} />
          <Route path="/edit-module/:id" element={<EditModule />} />
          <Route path="/add-module" element={<AddModule />} />

          {/* Enseignant Routes */}
          <Route path="/enseignant" element={<EnseignantList />} />
          <Route path="/enseignant/:id" element={<ViewEnseignant />} />
          <Route path="/edit-enseignant/:id" element={<EditEnseignant />} />
          <Route path="/add-enseignant" element={<AddEnseignant />} />
          <Route path="/import-enseignants" element={<ImportEnseignants />} />
          
      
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
          <Route path="/ListePV" element={<ListePVPage />} />

        
        </Routes>
      </div>
    </Router>
  );
}

export default App;
