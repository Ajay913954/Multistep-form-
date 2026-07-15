import { useState } from "react";
import "./App.css";

import Sidebar from "./components/Sidebar";
import PersonalInfo from "./components/PersonalInfo";
import SelectPlan from "./components/SelectPlan";
import AddOns from "./components/AddOns";
import Summary from "./components/Summary";
import ThankYou from "./components/ThankYou";

function App() {
  const [currentStep, setCurrentStep] = useState(1);

  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    phone: "",
    plan: "Arcade",
    billing: "Monthly",
    addons: [],
  });

  const nextStep = () => {
    if (currentStep < 5) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep((prev) => prev - 1);
    }
  };

  const updateFormData = (data) => {
    setFormData((prev) => ({
      ...prev,
      ...data,
    }));
  };

  return (
    <>
      <div className="app">
        <Sidebar currentStep={currentStep} />

        <div className="content">
          {currentStep === 1 && (
            <PersonalInfo
              formData={formData}
              updateFormData={updateFormData}
              nextStep={nextStep}
            />
          )}

          {currentStep === 2 && (
            <SelectPlan
              formData={formData}
              updateFormData={updateFormData}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {currentStep === 3 && (
            <AddOns
              formData={formData}
              updateFormData={updateFormData}
              nextStep={nextStep}
              prevStep={prevStep}
            />
          )}

          {currentStep === 4 && (
            <Summary
              formData={formData}
              prevStep={prevStep}
              nextStep={nextStep}
              setCurrentStep={setCurrentStep}
            />
          )}

          {currentStep === 5 && <ThankYou />}
        </div>
      </div>

      <footer className="attribution">
        Challenge by{" "}
        <a
          href="https://www.crio.do"
          target="_blank"
          rel="noreferrer"
        >
          Crio.Do
        </a>
        . Coded by{" "}
        <a
          href="https://www.github.com/Ajay913954"
          target="_blank"
          rel="noreferrer"
        >
          Ajay Gupta
        </a>
        .
      </footer>
    </>
  );
}

export default App;
