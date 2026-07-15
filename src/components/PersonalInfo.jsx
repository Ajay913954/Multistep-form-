import "./PersonalInfo.css";

function PersonalInfo({ formData, updateFormData, nextStep }) {
  const handleChange = (e) => {
    updateFormData({
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (e.target.checkValidity()) {
      nextStep();
    } else {
      e.target.reportValidity();
    }
  };

  return (
    <div className="personal-info">
      <h1>Personal Info</h1>

      <p>
        Please provide your name, email address, and phone number.
      </p>

      <form onSubmit={handleSubmit}>
        {/* Name */}
        <div className="form-group">
          <div className="label-row">
            <label htmlFor="userName">Name</label>
          </div>

          <input
            id="userName"
            type="text"
            name="userName"
            placeholder="e.g. Stephen King"
            value={formData.userName}
            onChange={handleChange}
            required
          />
        </div>

        {/* Email */}
        <div className="form-group">
          <div className="label-row">
            <label htmlFor="email">Email Address</label>
          </div>

          <input
            id="email"
            type="email"
            name="email"
            placeholder="e.g. stephenking@lorem.com"
            value={formData.email}
            onChange={handleChange}
            required
          />
        </div>

        {/* Phone */}
        <div className="form-group">
          <div className="label-row">
            <label htmlFor="phone">Phone Number</label>
          </div>

          <input
            id="phone"
            type="tel"
            name="phone"
            placeholder="e.g. +1 234 567 890"
            value={formData.phone}
            onChange={handleChange}
            required
          />
        </div>

        <div className="button-area">
          <button
            type="submit"
            id="next-button"
            className="next-btn"
          >
            Next Step
          </button>
        </div>
      </form>
    </div>
  );
}

export default PersonalInfo;