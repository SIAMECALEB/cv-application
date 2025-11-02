import React, { useState } from 'react';
import './styles/app.css';
import GeneralInfo from './components/GeneralInfo';
import Education from './components/Education';
import Experience from './components/Experience';
import CVPreview from './components/CVPreview';
import { UserRound, GraduationCap, Briefcase } from 'lucide-react';

function App() {
  const [general, setGeneral] = useState({});
  const [education, setEducation] = useState([]);
  const [experience, setExperience] = useState([]);

  return (
    <div className="app">
      <header>
        <h1>Professional CV Builder</h1>
        <p>Build your CV/resume easily and beautifully.</p>
      </header>

      <main className="main-content">
        <section className="form-sections">
          <div className="section-box">
            <UserRound className="icon"/>
            <GeneralInfo general={general} setGeneral={setGeneral} />
          </div>
          <div className="section-box">
            <GraduationCap className="icon"/>
            <Education education={education} setEducation={setEducation} />
          </div>
          <div className="section-box">
            <Briefcase className="icon"/>
            <Experience experience={experience} setExperience={setExperience} />
          </div>
        </section>

        <section className="preview-section">
          <CVPreview general={general} education={education} experience={experience} />
        </section>
      </main>

      <footer>
        <p>Made with ❤️ using React • Caleb Siame</p>
      </footer>
    </div>
  );
}

export default App;








