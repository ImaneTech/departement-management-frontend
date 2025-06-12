import React, { useState } from "react";
import { createFiliere } from "../../../services/filiereService"; 
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PopupMessage from '../../../components/PopupMessage';
import { Input } from "../../../components/ui/input";
import { Label } from "../../../components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { Textarea } from "../../../components/ui/textarea";

function AddFiliereForm() {
  const navigate = useNavigate();
  const [filiere, setFiliere] = useState({
    nom: "",
    cycle: "Licence",
    etat: "Active",
    nombreSemestre: "",
    capacite: "",
    niveauAdmission: "",
    dateCreation: "",
    responsable: "",
    description: "",
  });
  const [toast, setToast] = useState({ open: false, type: 'error', message: '' });
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });

  const token = localStorage.getItem('access_token');

  const handleChange = (e) => {
    setFiliere({ ...filiere, [e.target.name]: e.target.value });
  };

  const handleSelectChange = (name, value) => {
    setFiliere({ ...filiere, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setToast({ open: true, type: 'error', message: "Vous devez être connecté pour ajouter une filière" });
      return;
    }

    try {
      await createFiliere(filiere);
      setPopup({ open: true, type: 'success', message: 'Filière ajoutée avec succès' });
      setTimeout(() => {
        navigate('/filiere');
      }, 2000);
    } catch (error) {
      setToast({ open: true, type: 'error', message: error.message || 'Erreur lors de l\'ajout de la filière' });
    }
  };

  return (
    <div className="min-h-screen flex">
      <div className="flex-1 p-10">
        {popup.open && (
          <PopupMessage
            type={popup.type}
            message={popup.message}
            onClose={() => setPopup({ ...popup, open: false })}
            onOk={() => {
              setPopup({ ...popup, open: false });
              navigate('/filiere');
            }}
          />
        )}
        <div className="flex items-center mb-6">
          <button
            onClick={() => navigate('/filiere')}
            className="mr-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-6 h-6 text-gray-600" />
          </button>
          <h2 className="text-2xl font-bold text-gray-700">
            Ajouter une Nouvelle Filière
          </h2>
        </div>
        <form onSubmit={handleSubmit} className="grid grid-cols-2 gap-6">
          <div className="flex flex-col space-y-2">
            <Label htmlFor="nom">Nom de la Filière *</Label>
            <Input
              id="nom"
              name="nom"
              value={filiere.nom}
              onChange={handleChange}
              required
            />
          </div>

          <div className="flex flex-col space-y-2">
            <Label htmlFor="cycle">Cycle / Grade *</Label>
            <Select
              value={filiere.cycle}
              onValueChange={(value) => handleSelectChange("cycle", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner un cycle" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Licence">Licence</SelectItem>
                <SelectItem value="Master">Master</SelectItem>
                <SelectItem value="Ingénieur">Ingénieur</SelectItem>
                <SelectItem value="DEUST">DEUST</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col space-y-2">
            <Label htmlFor="etat">État *</Label>
            <Select
              value={filiere.etat}
              onValueChange={(value) => handleSelectChange("etat", value)}
            >
              <SelectTrigger>
                <SelectValue placeholder="Sélectionner un état" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Active">Active</SelectItem>
                <SelectItem value="Inactive">Inactive</SelectItem>
                <SelectItem value="En cours d'accréditation">
                  En cours d'accréditation
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex flex-col space-y-2">
            <Label htmlFor="nombreSemestre">Nombre de Semestres</Label>
            <Input
              id="nombreSemestre"
              type="number"
              name="nombreSemestre"
              value={filiere.nombreSemestre}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col space-y-2">
            <Label htmlFor="capacite">Capacité</Label>
            <Input
              id="capacite"
              type="number"
              name="capacite"
              value={filiere.capacite}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col space-y-2">
            <Label htmlFor="niveauAdmission">Niveau d'Admission</Label>
            <Input
              id="niveauAdmission"
              type="text"
              name="niveauAdmission"
              value={filiere.niveauAdmission}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col space-y-2">
            <Label htmlFor="dateCreation">Date de Création</Label>
            <Input
              id="dateCreation"
              type="date"
              name="dateCreation"
              value={filiere.dateCreation}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col space-y-2">
            <Label htmlFor="responsable">Responsable</Label>
            <Input
              id="responsable"
              type="text"
              name="responsable"
              value={filiere.responsable}
              onChange={handleChange}
            />
          </div>

          <div className="flex flex-col space-y-2 col-span-2">
            <Label htmlFor="description">Description</Label>
            <Textarea
              id="description"
              name="description"
              value={filiere.description}
              onChange={handleChange}
              rows="4"
            />
          </div>

          <div className="col-span-2 flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={() => navigate('/filiere')}
              className="bg-gray px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Enregistrer la Filière
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddFiliereForm;
