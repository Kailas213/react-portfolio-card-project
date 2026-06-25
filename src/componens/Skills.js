function Skills({ skills }) {
  return (
    <div className="skills-section">
      <span className="skills-label">Skills</span>
      <div className="skills-list">
        {skills.map((skill, index) => (
          <span key={index} className="skill-badge">{skill}</span>
        ))}
      </div>
    </div>
  );
}

export default Skills;
