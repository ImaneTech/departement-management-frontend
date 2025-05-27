import React from 'react';
import Sidebar from '../layouts/Sidebar';
import Header from '../layouts/Header'; 
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Calendar, ShoppingCart, UserPlus, CheckCircle, BookOpen } from 'lucide-react';
import { useNavigate } from 'react-router-dom';


const Dashboard = () => {
    const navigate = useNavigate(); 
      const handleNavigation = (path) => {
    try {
      navigate(path);
    } catch (error) {
      console.error('Navigation error:', error);
      alert('Erreur de navigation. Vérifiez que la page existe.');
    }
  };
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content with Header */}
      <div className="flex-1 flex flex-col">
        {/* Add our enhanced Header component */}
        <Header />
        
        {/* Main content */}
        <main className="flex-1 p-6 bg-gray-50">
          <div>
            <h1 className="text-2xl font-bold">Bonjour, Professeur X</h1>
            <p className="text-sm text-gray-600">Vendredi, 25 avril 2025</p>
          </div>

          {/* Quick Actions */}
          <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8 mt-6">
            <Card>
              <CardContent className="flex items-center space-x-4 py-4">
                <BookOpen className="text-gray-500" />
                <span>Attribuer une charge</span>
              </CardContent>
            </Card>
            <Card 
      className="cursor-pointer transition-shadow hover:shadow-md"
      onClick={() => handleNavigation('/Reunion')}
    >
      <CardContent className="flex items-center space-x-4 py-4">
        <Calendar className="text-gray-500" />
        <span>Planifier une réunion</span>
      </CardContent>
    </Card>

    <Card 
      className="cursor-pointer transition-shadow hover:shadow-md"
      onClick={() => handleNavigation('/create-commande')}
    >
      <CardContent className="flex items-center space-x-4 py-4">
        <ShoppingCart className="text-gray-500" />
        <span>Créer une Commande</span>
      </CardContent>
    </Card>
          </section>

          {/* Latest Activities */}
          <section>
            <h2 className="text-xl font-semibold mb-4">Dernières activités</h2>
            <div className="space-y-3">
              <Card className="p-4 flex items-start space-x-4">
                <UserPlus className="text-blue-500 mt-1" />
                <div>
                  <p className="font-medium">Ajout d'un nouvel enseignant</p>
                  <p className="text-sm text-gray-600">Dr. A a été ajouté au département informatique<br />Aujourd'hui, 10:23</p>
                </div>
              </Card>
              <Card className="p-4 flex items-start space-x-4">
                <BookOpen className="text-green-500 mt-1" />
                <div>
                  <p className="font-medium">Affectation de module</p>
                  <p className="text-sm text-gray-600">Module "UML" affecté à Prof Hajar<br />Aujourd'hui, 10:23</p>
                </div>
              </Card>
              <Card className="p-4 flex items-start space-x-4">
                <Calendar className="text-orange-400 mt-1" />
                <div>
                  <p className="font-medium">Planification de réunion</p>
                  <p className="text-sm text-gray-600">Réunion de département programmée pour le 28 avril 2025<br />Hier, 16:42</p>
                </div>
              </Card>
           
            </div>
            <div className="mt-4 text-blue-600 hover:underline cursor-pointer">Voir toutes les activités</div>
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;