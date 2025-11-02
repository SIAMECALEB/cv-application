import { useState } from "react";
import "../styles/form.css";
import { Book, Calendar, School, Save, Edit3 } from "lucide-react";

function Education({ onSave }) {
  const [isEditing, setIsEditing] = useState(true);
  const [edu, setEdu] = useState({
    school: "",
    title: "",
    date: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;
    setEdu((prev) => ({ ...prev, [name]: value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    onSave(edu);
    setIsEditing(false);
  }

  return (
    <div className="form-card">
      <h2>Education</h2>
      {isEditing ? (
        <form onSubmit={handleSubmit}>
          <div className="input-group">
            <School size={18} />
            <input
              type="text"
              name="school"
              placeholder="School Name"
              value={edu.school}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <Book size={18} />
            <input
              type="text"
              name="title"
              placeholder="Title of Study"
              value={edu.title}
              onChange={handleChange}
              required
            />
          </div>

          <div className="input-group">
            <Calendar size={18} />
            <input
              type="text"
              name="date"
              placeholder="Date of Study"
              value={edu.date}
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
          <p><strong>School:</strong> {edu.school}</p>
          <p><strong>Title:</strong> {edu.title}</p>
          <p><strong>Date:</strong> {edu.date}</p>
          <button onClick={() => setIsEditing(true)} className="edit-btn">
            <Edit3 size={16} /> Edit
          </button>
        </div>
      )}
    </div>
  );
}

export default Education;


