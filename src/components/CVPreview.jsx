import React from "react";

function CVPreview({ general, education, experience }) {
  return (
    <div>
      <h2>CV Preview</h2>

      <section>
        <h3>General Info</h3>
        <p><strong>Name:</strong> {general.name || '-'}</p>
        <p><strong>Email:</strong> {general.email || '-'}</p>
        <p><strong>Phone:</strong> {general.phone || '-'}</p>
      </section>

      <section>
        <h3>Education</h3>
        {education.length ? education.map((edu, i) => (
          <p key={i}><strong>{edu.degree}</strong> at {edu.school} ({edu.date})</p>
        )) : <p>-</p>}
      </section>

      <section>
        <h3>Experience</h3>
        {experience.length ? experience.map((exp, i) => (
          <p key={i}><strong>{exp.position}</strong> at {exp.company} ({exp.date})</p>
        )) : <p>-</p>}
      </section>
    </div>
  );
}

export default CVPreview;


