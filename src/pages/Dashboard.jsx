import React from 'react';
import Sidebar from '../layouts/Sidebar';
// import { Card, CardContent } from "../components/ui/card";
import { Card} from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Calendar, ShoppingCart, UserPlus, CheckCircle, BookOpen } from 'lucide-react';

const Dashboard = () => {
  return (
    <div className="min-h-screen flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main content */}
      <main className="flex-1 p-6 bg-gray-50">
        <header className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold">Bonjour, Professeur X</h1>
            <p className="text-sm text-gray-600">Vendredi, 25 avril 2025</p>
          </div>
          <div className="flex items-center space-x-4">
            <button className="text-gray-600 hover:text-black">
              <span className="sr-only">Notifications</span>
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-1.405-1.405A2.032 2.032 0 0118 14.158V11a6.002 6.002 0 00-4-5.659V4a2 2 0 10-4 0v1.341C8.67 6.165 8 7.388 8 8.75v5.408c0 .538-.214 1.055-.595 1.437L6 17h5m4 0v1a3 3 0 11-6 0v-1m6 0H9" />
              </svg>
            </button>
            <Button>Se déconnecter</Button>
          </div>
        </header>

        {/* Quick Actions */}
        <section className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <Card>
            <CardContent className="flex items-center space-x-4 py-4">
              <BookOpen className="text-gray-500" />
              <span>Attribuer une charge</span>
            </CardContent>
          </Card>
          <Card>
            <CardContent className="flex items-center space-x-4 py-4">
              <Calendar className="text-gray-500" />
              <span>Planifier une réunion</span>
            </CardContent>
          </Card>
          <Card>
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
                <p className="font-medium">Ajout d’un nouvel enseignant</p>
                <p className="text-sm text-gray-600">Dr. A a été ajouté au département informatique<br />Aujourd’hui, 10:23</p>
              </div>
            </Card>
            <Card className="p-4 flex items-start space-x-4">
              <BookOpen className="text-green-500 mt-1" />
              <div>
                <p className="font-medium">Affectation de module</p>
                <p className="text-sm text-gray-600">Module "UML" affecté à Prof Hajar<br />Aujourd’hui, 10:23</p>
              </div>
            </Card>
            <Card className="p-4 flex items-start space-x-4">
              <Calendar className="text-orange-400 mt-1" />
              <div>
                <p className="font-medium">Planification de réunion</p>
                <p className="text-sm text-gray-600">Réunion de département programmée pour le 28 avril 2025<br />Hier, 16:42</p>
              </div>
            </Card>
            <Card className="p-4 flex items-start space-x-4">
              <CheckCircle className="text-purple-500 mt-1" />
              <div>
                <p className="font-medium">Validation de demande</p>
                <p className="text-sm text-gray-600">Demande de congé de Dr. Y. Leblanc approuvée<br />Hier, 14:30</p>
              </div>
            </Card>
          </div>
          <div className="mt-4 text-blue-600 hover:underline cursor-pointer">Voir toutes les activités</div>
        </section>
      </main>
    </div>
  );
};

export default Dashboard;
