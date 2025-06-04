import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';

import Layout from "./layouts/Layout";
// Auth Pages
import LoginForm from './pages/Auth/loginForm';
import RegisterForm from './pages/Auth/Register';
import Verification from './pages/Auth/Verification';
import PersonalInfo from './pages/Auth/PersonalInfo';
import PasswordSetup from './pages/Auth/PasswordSetup';
import DepartmentSelection from './pages/Auth/DepartmentSelection';
import ResetPassword from "./pages/Auth/ResetPassword";
import ForgotPassword from "./pages/Auth/ForgotPassword";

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
import ImportModules from './pages/config/module/ImportModules';
import MultiUpload from './pages/config/MultiUpload';

// Charge Horaire
import ChargeHoraire from './pages/ChargeHoraire/ChargeHoraire';
import RapportPage from "./pages/ChargeHoraire/RapportPage";
import AffecterChargeForm1 from './pages/ChargeHoraire/AffecterChargeForm1';
import AffecterChargeForm2 from './pages/ChargeHoraire/AffecterChargeForm2';

// Commande
import CommandeAcceuil from './pages/Commande/CommandeAcceuil';
import OrderForm from './pages/Commande/OrderForm';
import ModifyOrderForm from './pages/Commande/modifyOrder';
import OrderDetails from './pages/Commande/OrderDetails';

// Réunion
import MesReunions from './pages/Reunion/ReunionAccueil';
import CreeReunion from './pages/Reunion/CreeReunion';
import ListeReunions from './pages/Reunion/listeDetailReunion';
import CreePV from './pages/Reunion/CreePV';
import ReunionADD from './pages/Reunion/ReunionADD';
import ListePVPage from './pages/Reunion/ListePVPage';

import ReunionsExternes from './pages/Reunion/ReunionExterne';

// Settings
import ProfilePage from './pages/settings/Profile';
import EditProfile from './pages/settings/EditProfile';
import Parametre from './pages/settings/Parametre';
import Logout from './pages/settings/Logout';

const AuthLayout = ({ children }) => {
  return <div className="auth-layout">{children}</div>;
};

const ProtectedRoute = () => {
  const isAuthenticated = localStorage.getItem('access_token'); 

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return (
    <Layout>
      <Outlet />
    </Layout>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public routes - No Layout */}
        <Route >
          <Route path="/login" element={<LoginForm />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/verify-code" element={<Verification />} />
          <Route path="/personal-info" element={<PersonalInfo />} />
          <Route path="/password" element={<PasswordSetup />} />
          <Route path="/department" element={<DepartmentSelection />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password" element={<ResetPassword />} />
        </Route>

        {/* Protected routes - With Layout */}
        <Route element={<ProtectedRoute />}>
          <Route path="/" element={<Navigate to="/dashboard" replace />} />
          <Route path="/dashboard" element={<Dashboard />} />

          {/* Configuration Routes */}
          <Route path="/upload" element={<MultiUpload />} />
          
          {/* Filière Routes */}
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
          <Route path="/import-modules" element={<ImportModules />} />

          {/* Enseignant Routes */}
          <Route path="/enseignant" element={<EnseignantList />} />
          <Route path="/enseignant/:id" element={<ViewEnseignant />} />
          <Route path="/edit-enseignant/:id" element={<EditEnseignant />} />
          <Route path="/add-enseignant" element={<AddEnseignant />} />
          <Route path="/import-enseignants" element={<ImportEnseignants />} />

          {/* Charge Horaire */}
          <Route path="/charge-horaire" element={<ChargeHoraire />} />
          <Route path="/affectation" element={<AffecterChargeForm1 />} />
       <Route path="/affectation/modules" element={<AffecterChargeForm2 />} />
       <Route path="/rapports" element={<RapportPage />} />


          {/* Commande */}
          <Route path="/orders" element={<CommandeAcceuil />} />
          <Route path="/create-commande" element={<OrderForm />} />
          <Route path="/modify-order/:id" element={<ModifyOrderForm />} />
          <Route path="/order-details/:id" element={<OrderDetails />} />

          {/* Réunions */}
          <Route path="/reunions/mes-reunions" element={<MesReunions />} />
          <Route path="/Reunion" element={<CreeReunion />} />
          <Route path="/DetailReunion/:id" element={<ListeReunions />} />
          <Route path="/PV/:id" element={<CreePV />} />
          <Route path="/AddReunion" element={<ReunionADD />} />

             <Route path="/PV/:id" element={<CreePV />} />
              <Route path="/AddReunion" element={<ReunionADD />} />
          <Route path="/ListePV" element={<ListePVPage />} />


         <Route path="/reunions/externes" element={<ReunionsExternes />} />
        
       
     

          {/* Settings */}
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/edit-profile" element={<EditProfile />} />
          <Route path="/parametre" element={<Parametre />} />
          <Route path="/logout" element={<Logout />} />


        {/* Catch-all route */}
        <Route path="*" element={<Navigate to="/login" replace />} />

        </Route>
      </Routes>
      </Router>


  );
}

export default App;