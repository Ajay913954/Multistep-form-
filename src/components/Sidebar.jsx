import "./Sidebar.css";

function Sidebar({ currentStep }) {
  const steps = [
    {
      number: 1,
      step: "Step 1",
      title: "Your Info",
    },
    {
      number: 2,
      step: "Step 2",
      title: "Select Plan",
    },
    {
      number: 3,
      step: "Step 3",
      title: "Add-ons",
    },
    {
      number: 4,
      step: "Step 4",
      title: "Summary",
    },
  ];

  return (
    <aside className="sidebar">
      {steps.map((item) => (
        <div className="sidebar-item" key={item.number}>
          <div
            className={
              currentStep === item.number
                ? "step-number active"
                : "step-number"
            }
          >
            {item.number}
          </div>

          <div className="step-details">
            <p>{item.step}</p>
            <h4>{item.title}</h4>
          </div>
        </div>
      ))}
    </aside>
  );
}

export default Sidebar;