import { useState, useEffect } from "react";
import { BookOpen, ChevronDown, CheckCircle, Circle } from "lucide-react";
import logoFst from "../../assets/logo_fst.png";

export default function DepartmentSelection({ initialData, onNext }) {
  const [formData, setFormData] = useState({ departement: "" });
  const [departments, setDepartments] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [loadingDepartments, setLoadingDepartments] = useState(true);

  useEffect(() => {
    // Fetch departments from backend API on component mount
    async function fetchDepartments() {
      try {
        const response = await fetch("http://localhost:8080/api/departements");
        if (!response.ok) {
          throw new Error("Failed to fetch departments");
        }
        const data = await response.json();
        setDepartments(data);
      } catch (error) {
        console.error(error);
        setError("Impossible de charger les départements");
      } finally {
        setLoadingDepartments(false);
      }
    }

    fetchDepartments();
  }, []);

  useEffect(() => {
    if (initialData) {
      setFormData({
          departement: initialData.departement?.id?.toString() || "",
      });
    }
  }, [initialData]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prevData) => ({
      ...prevData,
      [name]: value,
    }));

    if (error) setError("");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!formData.departement) {
      setError("Veuillez sélectionner un département");
      return;
    }

    try {
      setIsLoading(true);
     await onNext({ departement: Number(formData.departement) });

    } catch (error) {
      console.error("Error during registration:", error);
      setError("Erreur lors de l'inscription.");
    } finally {
      setIsLoading(false);
    }
  };



  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full bg-white p-6 rounded-lg shadow-xl border border-blue-100">
        <div className="text-center mb-4">
          <div className="flex justify-center mb-4">
            <img
              src={logoFst}
              alt="Faculté des Sciences et Techniques"
              className="h-16"
            />
          </div>
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Inscription</h2>
          <p className="text-gray-500 mb-4 text-sm">Choisissez votre département</p>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded mb-4 text-sm">
            {error}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="departement"
              className="block text-sm font-medium text-gray-700 mb-2"
            >
              Nom de Département
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <BookOpen size={16} className="text-gray-400" />
              </div>
              <select
                id="departement"
                name="departement"
                value={formData.departement}
                onChange={handleChange}
                aria-label="Sélectionnez votre département"
                className="w-full pl-9 pr-10 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50 appearance-none"
                required
                disabled={isLoading}
              >
                <option value="">Sélectionner un département</option>
                {departments.map((dept) => (
                  <option key={dept.id} value={dept.id}>
                    {dept.name}
                  </option>
                ))}
              </select>
              <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                <ChevronDown size={16} className="text-gray-400" />
              </div>
            </div>
          </div>

          <div className="mt-4">
            <button
              type="submit"
              className={`w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors flex items-center justify-center text-sm font-medium ${
                isLoading ? "opacity-70 cursor-not-allowed" : ""
              }`}
              disabled={isLoading}
            >
              {isLoading ? "Enregistrement..." : "S'inscrire"}
            </button>
          </div>
        </form>

        <div className="text-center mt-4 text-xs text-blue-600">
          Vous avez déjà un compte ?
          <a href="/login" className="ml-1 text-blue-600 hover:text-blue-800 font-medium">
            Connectez-vous
          </a>
        </div>
      </div>

        {/* Step Indicator */}
        <div className="flex justify-center mt-6 space-x-6 text-sm">
          <div className="flex items-center space-x-1 text-blue-600">
            <CheckCircle size={18} />
            <span>Données personnelles</span>
          </div>
          <div className="flex items-center space-x-1 text-blue-600">
            <CheckCircle size={18} />
            <span>Mot de passe</span>
          </div>
          <div className="flex items-center space-x-1 text-blue-600 font-semibold">
            <Circle size={18} className="fill-blue-600 text-blue" />
            <span>Département</span>
          </div>
        </div>
      </div>

  );
}