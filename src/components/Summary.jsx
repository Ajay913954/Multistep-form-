import "./Summary.css";

function Summary({
  formData,
  prevStep,
  nextStep,
  setCurrentStep,
}) {
  const planPrices = {
    Arcade: {
      Monthly: 9,
      Yearly: 90,
    },
    Advanced: {
      Monthly: 12,
      Yearly: 120,
    },
    Pro: {
      Monthly: 15,
      Yearly: 150,
    },
  };

  const addonPrices = {
    "Online service": {
      Monthly: 1,
      Yearly: 10,
    },
    "Larger storage": {
      Monthly: 2,
      Yearly: 20,
    },
    "Customizable profile": {
      Monthly: 2,
      Yearly: 20,
    },
  };

  const planPrice =
    planPrices[formData.plan][formData.billing];

  const addonsTotal = formData.addons.reduce(
    (total, addon) =>
      total + addonPrices[addon][formData.billing],
    0
  );

  const total = planPrice + addonsTotal;

  return (
    <div className="summary-page">
      <h1>Finishing up</h1>

      <p>
        Double-check everything looks OK before confirming.
      </p>

      <div className="summary-box">
        <div className="summary-plan">
          <div>
            <h3>
              {formData.plan} ({formData.billing})
            </h3>

            <button
              className="change-btn"
              onClick={() => setCurrentStep(2)}
            >
              Change
            </button>
          </div>

          <h3>
            ${planPrice}
            {formData.billing === "Monthly"
              ? "/mo"
              : "/yr"}
          </h3>
        </div>

        <hr />

        {formData.addons.map((addon) => (
          <div
            className="summary-addon"
            key={addon}
          >
            <span>{addon}</span>

            <span>
              +$
              {addonPrices[addon][formData.billing]}
              {formData.billing === "Monthly"
                ? "/mo"
                : "/yr"}
            </span>
          </div>
        ))}
      </div>

      <div className="summary-total">
        <span>
          Total (per{" "}
          {formData.billing === "Monthly"
            ? "month"
            : "year"}
          )
        </span>

        <h2>
          +${total}
          {formData.billing === "Monthly"
            ? "/mo"
            : "/yr"}
        </h2>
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
          className="confirm-btn"
          onClick={nextStep}
        >
          Confirm
        </button>
      </div>
    </div>
  );
}

export default Summary;