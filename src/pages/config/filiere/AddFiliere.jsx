"use client";

import React, { useState } from "react";
import { createFiliere } from "../../../services/filiereService";
import { useNavigate } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PopupMessage from "../../../components/PopupMessage";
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

  const [toast, setToast] = useState({
    open: false,
    type: "error",
    message: "",
  });

  const [popup, setPopup] = useState({
    open: false,
    type: "success",
    message: "",
  });

  const token = localStorage.getItem("access_token");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFiliere((prev) => ({ ...prev, [name]: value }));
  };

  const handleSelectChange = (name, value) => {
    setFiliere((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!token) {
      setToast({
        open: true,
        type: "error",
        message: "Vous devez être connecté pour ajouter une filière.",
      });
      return;
    }

    try {
      await createFiliere(filiere);
      setPopup({
        open: true,
        type: "success",
        message: "Filière ajoutée avec succès.",
      });
      setTimeout(() => navigate("/filiere"), 2000);
    } catch (error) {
      setToast({
        open: true,
        type: "error",
        message:
          error?.response?.data?.message ||
          "Erreur lors de l'ajout de la filière.",
      });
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
              navigate("/filiere");
            }}
          />
        )}

        <div className="flex items-center gap-4 mb-6">
          <button
            className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-200 hover:bg-gray-300"
            onClick={() => navigate('/filiere')}
          >
            <ArrowLeft className="w-5 h-5 text-gray-600" />
          </button>
          <h2 className="text-2xl font-bold text-gray-700">
            Ajouter une Filière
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
            <select
              id="cycle"
              name="cycle"
              value={filiere.cycle}
              onChange={(e) => handleSelectChange("cycle", e.target.value)}
              className="border rounded px-3 py-2"
            >
              <option value="Licence">Licence</option>
              <option value="Master">Master</option>
              <option value="Ingénieur">Ingénieur</option>
              <option value="DEUST">DEUST</option>
            </select>
          </div>
          <div className="flex flex-col space-y-2">
            <Label htmlFor="etat">État *</Label>
            <select
              id="etat"
              name="etat"
              value={filiere.etat}
              onChange={(e) => handleSelectChange("etat", e.target.value)}
              className="border rounded px-3 py-2"
            >
              <option value="">Sélectionner un état</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
              <option value="En cours d'accréditation">En cours d'accréditation</option>
            </select>
          </div>
          <div className="flex flex-col space-y-2">
            <Label htmlFor="nombreSemestre">Nombre de Semestres</Label>
            <Input
              id="nombreSemestre"
              name="nombreSemestre"
              type="number"
              min={1}
              value={filiere.nombreSemestre}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col space-y-2">
            <Label htmlFor="capacite">Capacité</Label>
            <Input
              id="capacite"
              name="capacite"
              type="number"
              min={1}
              value={filiere.capacite}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col space-y-2">
            <Label htmlFor="niveauAdmission">Niveau d'Admission</Label>
            <Input
              id="niveauAdmission"
              name="niveauAdmission"
              value={filiere.niveauAdmission}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col space-y-2">
            <Label htmlFor="dateCreation">Date de Création</Label>
            <Input
              id="dateCreation"
              name="dateCreation"
              type="date"
              value={filiere.dateCreation}
              onChange={handleChange}
            />
          </div>
          <div className="flex flex-col space-y-2">
            <Label htmlFor="responsable">Responsable</Label>
            <Input
              id="responsable"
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
              rows="4"
              value={filiere.description}
              onChange={handleChange}
            />
          </div>
          <div className="col-span-2 flex justify-end space-x-4 pt-4">
            <button
              type="button"
              onClick={() => navigate("/filiere")}
              className="bg-gray-100 px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-200 transition-colors"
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
