import styles from "./AboutMe.module.css";

const today = new Date().toLocaleDateString();
const currentHour = new Date().getHours();

function formatName(name) {
  return name.toUpperCase();
}

function AboutMe() {
  const name = "Hussnain Ahmad";
  const department = "Computer Science";
  const semester = 5;
  const startYear = 2024;
  const isOpenToWork = true;
  const skills = ["React", "JavaScript", "CSS", "Node.js", "Git"];

  const headingStyle = {
    color: "#1d4ed8",
    fontSize: "26px",
    marginBottom: "10px",
  };

  return (
    <>
      {/* About Me section for JSX practice */}
      <section className={styles.about}>
        <h2 style={headingStyle}>About Me</h2>
        <p>{currentHour < 12 ? "Good morning" : "Good afternoon"}, I am {formatName(name)}.</p>
        <p>Department: {department}</p>
        <p>Semester: {semester}</p>
        <p>Graduation year: {startYear + 4}</p>
        <p>Today: {today}</p>
        {isOpenToWork && <p className={styles.openToWork}>Open to work</p>}
        <ul className={styles.skillList}>
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
      </section>
    </>
  );
}

export default AboutMe;
