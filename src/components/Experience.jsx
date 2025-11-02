import { useState } from "react";
import "../styles/form.css";
import { Briefcase, ClipboardList, Calendar, Save, Edit3 } from "lucide-react";

function Experience({ onSave }) {
  const [isEditing, setIsEditing] = useState(true);
  const [exp, setExp] = useState({
    company: "",
    position: "",
    responsibilities: "",
    from: "",
    until: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setExp((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(exp);
    setIsEditing(false);
  }

  return (
    <div className="form-card">
      <h2>Experience</h2>
      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <Briefcase size={18} />
            <input
              type="text"
              name="company"
              placeholder="Company Name"
              value={exp.company}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <ClipboardList size={18} />
            <input
              type="text"
              name="position"
              placeholder="Position Title"
              value={exp.position}
              onChange={handleChange}
              required
            />
          </div>

          <textarea
            name="responsibilities"
            placeholder="Main Responsibilities"
            value={exp.responsibilities}
            onChange={handleChange}
            required
          />

          <div className="input-row">
            <div className="input-group">
              <Calendar size={18} />
              <input
                type="text"
                name="from"
                placeholder="From"
                value={exp.from}
                onChange={handleChange}
              />
            </div>
            <div className="input-group">
              <Calendar size={18} />
              <input
                type="text"
                name="until"
                placeholder="Until"
                value={exp.until}
                onChange={handleChange}
              />
            </div>
          </div>

          <button type="submit" className="save-btn">
            <Save size={16} /> Submit
          </button>
        </form>
      ) : (
        <div className="info-display">
          <p><strong>Company:</strong> {exp.company}</p>
          <p><strong>Position:</strong> {exp.position}</p>
          <p><strong>Responsibilities:</strong> {exp.responsibilities}</p>
          <p><strong>From:</strong> {exp.from} - <strong>Until:</strong> {exp.until}</p>
          <button onClick={() => setIsEditing(true)} className="edit-btn">
            <Edit3 size={16} /> Edit
          </button>
        </div>
      )}
    </div>
  );
}

export default Experience;

