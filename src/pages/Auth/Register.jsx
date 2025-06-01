import { useState } from "react";
import PersonalInfo from "./PersonalInfo";
import PasswordSetup from "./PasswordSetup";
import DepartmentSelection from "./DepartmentSelection";
import authService from "../../services/authservice";
import { useNavigate } from "react-router-dom";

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

  // Handle next step or final submit
const handleNext = async (dataFromStep) => {
  const updatedData = {
    ...registrationData,
    ...dataFromStep,
 departement: dataFromStep.departement
      ? { id: Number(dataFromStep.departement) }
      : registrationData.departement,
  };

  setRegistrationData(updatedData);


    if (step < 3) {
      setStep(step + 1);
    } else {
      // Final step - submit to database
      try {
        console.log("Submitting registration data:", updatedData);

        const response = await authService.registerUser(updatedData);
        console.log("Registration response:", response);

        // Check if registration was successful
        if (
          response &&
          (response.success || response.message?.includes("successfully"))
        ) {
          // Show success message and redirect
          alert("Inscription réussie! Veuillez vérifier votre email.");
          console.log(
            "Navigating to verification with email:",
            updatedData.email
          );
          navigate("/verify-code", { state: { email: updatedData.email } });
        } else {
          // Handle unexpected response format
          throw new Error(
            response.message || "Registration failed with unknown error"
          );
        }
      } catch (error) {
        console.error("Registration error:", error);

        // Re-throw the error so DepartmentSelection can handle it
        throw error;
      }
    }
  };

  return (
    <>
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
