import arcade from "../assets/icon-arcade.svg";
import advanced from "../assets/icon-advanced.svg";
import pro from "../assets/icon-pro.svg";
import "./SelectPlan.css";

function SelectPlan({
  formData,
  updateFormData,
  nextStep,
  prevStep,
}) {
  const plans = [
    {
      name: "Arcade",
      monthly: 9,
      yearly: 90,
      icon: arcade,
    },
    {
      name: "Advanced",
      monthly: 12,
      yearly: 120,
      icon: advanced,
    },
    {
      name: "Pro",
      monthly: 15,
      yearly: 150,
      icon: pro,
    },
  ];

  const handlePlan = (plan) => {
    updateFormData({
      plan,
    });
  };

  const toggleBilling = () => {
    updateFormData({
      billing:
        formData.billing === "Monthly"
          ? "Yearly"
          : "Monthly",
    });
  };

  return (
    <div className="select-plan">
      <h1>Select your plan</h1>

      <p>
        You have the option of monthly or yearly billing.
      </p>

      <div className="plans">
        {plans.map((item) => (
          <div
            key={item.name}
            className={
              formData.plan === item.name
                ? "plan_card selected"
                : "plan_card"
            }
            onClick={() => handlePlan(item.name)}
          >
            <img
              src={item.icon}
              alt={item.name}
            />

            <h3>{item.name}</h3>

            <p>
              {formData.billing === "Monthly"
                ? `$${item.monthly}/mo`
                : `$${item.yearly}/yr`}
            </p>

            {formData.billing === "Yearly" && (
              <span>2 months free</span>
            )}
          </div>
        ))}
      </div>

      <div className="billing">
        <span
          className={
            formData.billing === "Monthly"
              ? "active-text"
              : ""
          }
        >
          Monthly
        </span>

        <label className="switch">
          <input
            type="checkbox"
            checked={formData.billing === "Yearly"}
            onChange={toggleBilling}
          />

          <span className="slider"></span>
        </label>

        <span
          className={
            formData.billing === "Yearly"
              ? "active-text"
              : ""
          }
        >
          Yearly
        </span>
      </div>

      <div className="buttons">
        <button
          className="back-btn"
          onClick={prevStep}
        >
          Go Back
        </button>

        <button
          id="next-button"
          className="next-btn"
          onClick={nextStep}
        >
          Next Step
        </button>
      </div>
    </div>
  );
}

export default SelectPlan;