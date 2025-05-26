import React, { useState, useEffect } from "react";
import { Mail, ChevronRight } from "lucide-react";
import logoFst from "../../assets/logo_fst.png";
import { useNavigate, useLocation } from "react-router-dom";
import authService from "../../services/authservice";

const VerificationCodeStep = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const email = location.state?.email;

  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);

  // Redirect if email is missing
  useEffect(() => {
    if (!email) {
      alert("Email is missing. Redirecting to registration.");
      navigate("/register");
    }
  }, [email, navigate]);

  const handleChange = (e) => {
    setCode(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const result = await authService.verifyCode(email, code);
      // Success case - either newly verified or already verified
      alert(result.message || "Email verified successfully!");
      navigate("/login");
    } catch (error) {
      console.error("Verification error:", error);
      alert("Échec de la vérification : " + error.message);
    } finally {
      setLoading(false);
    }
  };

  console.log("Email passed to VerificationCodeStep:", email);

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

          <h2 className="text-xl font-semibold text-gray-700 mb-2">
            Vérification
          </h2>
          <p className="text-gray-500 mb-4 text-sm">
            Votre code de vérification a été envoyé à votre email
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Code de vérification
            </label>
            <div className="relative">
              <div className="absolute left-3 top-1/2 -translate-y-1/2">
                <Mail size={16} className="text-gray-400" />
              </div>
              <input
                type="text"
                name="verificationCode"
                value={code}
                onChange={handleChange}
                placeholder="Entrez le code"
                className="w-full pl-9 pr-4 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-gray-50"
                required
                disabled={loading}
              />
            </div>
          </div>

          <div className="mt-4">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors flex items-center justify-center text-sm font-medium disabled:opacity-50"
            >
              <ChevronRight size={16} className="mr-2" />
              {loading ? "Vérification..." : "Suivant"}
            </button>
          </div>
        </form>

        <div className="text-center mt-4 text-xs text-gray-600">
          Vous avez déjà un compte ?
          <a
            href="/login"
            className="ml-1 text-blue-600 hover:text-blue-800 font-medium"
          >
            Connectez-vous
          </a>
        </div>
      </div>
    </div>
  );
};

export default VerificationCodeStep;
