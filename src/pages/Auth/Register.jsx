import { useState } from "react";
import PersonalInfo from "./PersonalInfo";
import PasswordSetup from "./PasswordSetup";
import DepartmentSelection from "./DepartmentSelection";
import authService from "../../services/authservice";
import { useNavigate } from "react-router-dom";
import PopupMessage from '../../components/PopupMessage';
import Toast from '../../components/Toast';

export default function Register() {
  const [registrationData, setRegistrationData] = useState({
    lastName: "",
    firstName: "",
    email: "",
    password: "",
    departement: { id: null },
  });

  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const [popup, setPopup] = useState({ open: false, type: 'success', message: '' });
  const [toast, setToast] = useState({ open: false, type: 'success', message: '' });

  const validateEmail = (email) => {
    // Simple email regex
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  };

  const validatePassword = (password) => {
    // At least 8 chars, one uppercase, one lowercase, one number, one special char
    return /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=[\]{};':"\\|,.<>/?]).{8,}$/.test(password);
  };

  // Handle next step or final submit
  const handleNext = async (dataFromStep) => {
    const updatedData = {
      ...registrationData,
      ...dataFromStep,
      departement: dataFromStep.departement
        ? { id: Number(dataFromStep.departement) }
        : registrationData.departement,
    };

    // Step 1: Personal Info (validate email)
    if (step === 1) {
      if (!validateEmail(updatedData.email)) {
        setToast({ open: true, type: 'error', message: "L'email n'est pas valide." });
        return;
      }
    }

    // Step 2: Password (validate password and confirmation)
    if (step === 2) {
      if (!validatePassword(updatedData.password)) {
        setToast({ open: true, type: 'error', message: "Le mot de passe doit comporter au moins 8 caractères, une majuscule, une minuscule, un chiffre et un caractère spécial." });
        return;
      }
      if (updatedData.password !== dataFromStep.confirmPassword) {
        setToast({ open: true, type: 'error', message: "Les mots de passe ne correspondent pas." });
        return;
      }
    }

    setRegistrationData(updatedData);

    if (step < 3) {
      setStep(step + 1);
    } else {
      // Final step - submit to database
      try {
        const response = await authService.registerUser(updatedData);
        // Check if registration was successful
        if (
          response &&
          (response.success || response.message?.includes("successfully"))
        ) {
          setPopup({ open: true, type: 'success', message: 'Inscription réussie! Veuillez vérifier votre email.' });
          setTimeout(() => {
            setPopup({ ...popup, open: false });
            navigate("/verify-code", { state: { email: updatedData.email } });
          }, 2000);
        } else if (response.message && response.message.toLowerCase().includes('existe')) {
          setToast({ open: true, type: 'error', message: "L'utilisateur existe déjà avec cet email." });
        } else {
          // Handle unexpected response format
          throw new Error(
            response.message || "Registration failed with unknown error"
          );
        }
      } catch (error) {
        let msg = error.message || "Erreur lors de l'inscription.";
        if (msg.toLowerCase().includes('existe')) {
          msg = "L'utilisateur existe déjà avec cet email.";
        }
        setToast({ open: true, type: 'error', message: msg });
      }
    }
  };

  return (
    <>
      {popup.open && (
        <PopupMessage
          type={popup.type}
          message={popup.message}
          onClose={() => setPopup({ ...popup, open: false })}
          onOk={() => {
            setPopup({ ...popup, open: false });
            navigate('/verify-code', { state: { email: registrationData.email } });
          }}
        />
      )}
      {toast.open && (
        <Toast
          type={toast.type}
          message={toast.message}
          onClose={() => setToast({ ...toast, open: false })}
        />
      )}
      {step === 1 && (
        <PersonalInfo initialData={registrationData} onNext={handleNext} />
      )}
      {step === 2 && (
        <PasswordSetup initialData={registrationData} onNext={handleNext} />
      )}
      {step === 3 && (
        <DepartmentSelection
          initialData={registrationData}
          onNext={handleNext}
        />
      )}
    </>
  );
}
