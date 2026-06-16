import { useState } from "react";
import "./UserForm.css";

function UserForm({ onAdd }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = () => {
    if (name.trim() === "") {
      setError("Le nom ne peut pas être vide.");
      return;
    }
    onAdd(name.trim());
    setName("");
    setError("");
  };

  return (
    <div className="form">
      <h3 className="form-title">Ajouter un utilisateur</h3>
      <div className="form-row">
        <input
          className="form-input"
          type="text"
          placeholder="Nom complet..."
          value={name}
          onChange={(e) => setName(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSubmit()}
        />
        <button className="form-btn" onClick={handleSubmit}>
          + Ajouter
        </button>
      </div>
      {error && <p className="form-error">{error}</p>}
    </div>
  );
}

export default UserForm;
