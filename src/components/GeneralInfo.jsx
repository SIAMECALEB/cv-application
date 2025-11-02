import { useState } from "react";
import "../styles/form.css";
import { User, Mail, Phone, Edit3, Save } from "lucide-react";

function GeneralInfo({ onSave }) {
  const [isEditing, setIsEditing] = useState(true);
  const [info, setInfo] = useState({
    name: "",
    email: "",
    phone: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setInfo((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(info);
    setIsEditing(false);
  }

  return (
    <div className="form-card">
      <h2>General Information</h2>
      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <User size={18} />
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={info.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <Mail size={18} />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={info.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <Phone size={18} />
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={info.phone}
              onChange={handleChange}
              required
            />
          </div>

          <button type="submit" className="save-btn">
            <Save size={16} /> Submit
          </button>
        </form>
      ) : (
        <div className="info-display">
          <p><strong>Name:</strong> {info.name}</p>
          <p><strong>Email:</strong> {info.email}</p>
          <p><strong>Phone:</strong> {info.phone}</p>
          <button onClick={() => setIsEditing(true)} className="edit-btn">
            <Edit3 size={16} /> Edit
          </button>
        </div>
      )}
    </div>
  );
}

export default GeneralInfo;



