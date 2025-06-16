import { useState, useEffect } from "react";
import { BookOpen, CheckCircle, Circle } from "lucide-react";
import logoFst from "../../assets/logo_fst.png";
import Select from "react-select";
import Toast from "../../components/Toast";

const API_URL = process.env.REACT_APP_API_URL;

export default function DepartmentSelection({ initialData, onNext }) {
  const [departments, setDepartments] = useState([]);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [loadingDepartments, setLoadingDepartments] = useState(true);
  const [toast, setToast] = useState({ open: false, type: "error", message: "" });

  useEffect(() => {
    async function fetchDepartments() {
      try {
        const response = await fetch(`${API_URL}/departements`);
        if (!response.ok) {
          throw new Error("Impossible de charger les départements");
        }
        const data = await response.json();
        setDepartments(data);
      } catch (error) {
        setToast({
          open: true,
          type: "error",
          message: error.message || "Erreur lors du chargement des départements",
        });
      } finally {
        setLoadingDepartments(false);
      }
    }
    fetchDepartments();
  }, []);

  useEffect(() => {
    if (initialData && initialData.departement?.id && departments.length > 0) {
      const matched = departments.find((d) => d.id === initialData.departement.id);
      if (matched) {
        setSelectedDepartment({ value: matched.id, label: matched.name });
      }
    }
  }, [initialData, departments]);

  const handleChange = (option) => {
    setSelectedDepartment(option);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!selectedDepartment) {
      setToast({
        open: true,
        type: "error",
        message: "Veuillez sélectionner un département pour continuer.",
      });
      return;
    }

    try {
      setToast({ open: false, type: "", message: "" });
      setIsLoading(true);
      await onNext({ departement: Number(selectedDepartment.value) });
    } catch (error) {
      setToast({
        open: true,
        type: "error",
        message: "Une erreur est survenue. Veuillez réessayer.",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 to-blue-100 flex flex-col items-center justify-center p-4">
      {toast.open && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast({ ...toast, open: false })}
        />
      )}
      <div className="max-w-md w-full bg-white p-6 rounded-lg shadow-xl border border-blue-100">
        <div className="text-center mb-4">
          <img src={logoFst} alt="Faculté des Sciences et Techniques" className="h-16 mx-auto mb-4" />
          <h2 className="text-xl font-semibold text-gray-700 mb-2">Inscription</h2>
          <p className="text-gray-500 mb-4 text-sm">Choisissez votre département</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Nom de Département
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <BookOpen size={16} className="text-gray-400" />
              </div>
              <Select
                options={departments.map((dept) => ({
                  value: dept.id,
                  label: dept.name,
                }))}
                value={selectedDepartment}
                onChange={handleChange}
                placeholder="Sélectionner un département"
                isDisabled={isLoading || loadingDepartments}
                className="pl-8"
              />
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
          <a href="/login" className="ml-1 font-medium hover:text-blue-800">
            Connectez-vous
          </a>
        </div>
      </div>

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
