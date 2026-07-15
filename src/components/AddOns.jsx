import "./AddOns.css";

function AddOns({
  formData,
  updateFormData,
  nextStep,
  prevStep,
}) {
  const addons = [
    {
      name: "Online service",
      description: "Access to multiplayer games",
      monthly: 1,
      yearly: 10,
    },
    {
      name: "Larger storage",
      description: "Extra 1TB of cloud save",
      monthly: 2,
      yearly: 20,
    },
    {
      name: "Customizable profile",
      description: "Custom theme on your profile",
      monthly: 2,
      yearly: 20,
    },
  ];

  const toggleAddon = (addonName) => {
    let updatedAddons;

    if (formData.addons.includes(addonName)) {
      updatedAddons = formData.addons.filter(
        (item) => item !== addonName
      );
    } else {
      updatedAddons = [...formData.addons, addonName];
    }

    updateFormData({
      addons: updatedAddons,
    });
  };

  return (
    <div className="addons-page">
      <h1>Pick add-ons</h1>

      <p>
        Add-ons help enhance your gaming experience.
      </p>

      <div className="addons-list">
        {addons.map((addon) => (
          <div
            key={addon.name}
            className={
              formData.addons.includes(addon.name)
                ? "addon_card selected"
                : "addon_card"
            }
            onClick={() => toggleAddon(addon.name)}
          >
            <input
              type="checkbox"
              checked={formData.addons.includes(addon.name)}
              readOnly
            />

            <div className="addon-info">
              <h3>{addon.name}</h3>
              <p>{addon.description}</p>
            </div>

            <span className="price">
              {formData.billing === "Monthly"
                ? `+$${addon.monthly}/mo`
                : `+$${addon.yearly}/yr`}
            </span>
          </div>
        ))}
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

export default AddOns;