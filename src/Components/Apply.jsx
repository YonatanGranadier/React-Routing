import "./Apply.css"
import Menu from "./Menu.jsx"


import React, { useState } from "react";

function Apply() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [reason, setReason] = useState("");

  function submitApplication() {
    if (!name || !email || reason.length < 400) {
      alert("Please fill all fields and write at least 400 characters 😤");
      return;
    }
    alert(`Application sent!\nName: ${name}\nEmail: ${email}\nReason: ${reason}`);
  }

  return (
  <>  <div className="apply-form">
      <p className="apply-label">Name:</p>
      <input
        className="apply-input"
        type="text"
        placeholder="Full government name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <p className="apply-label">E-mail address:</p>
      <input
        className="apply-input"
        type="text"
        placeholder="Gmail"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <p className="apply-label">Why should you become Roi's friend:</p>
      <textarea
        className="apply-textarea"
        placeholder="Use at least 400 characters"
        value={reason}
        onChange={(e) => setReason(e.target.value)}
      />

      <button className="apply-btn" onClick={submitApplication}>
        Submit Application
      </button>
    </div>

</>
  );
}

export default Apply;
