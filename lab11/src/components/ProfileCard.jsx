import SkillList from "./SkillList";
import styles from "./ProfileCard.module.css";

function ProfileCard({ name, role, level, isAvailable = true, skills = [], email, onContact, children }) {
  const cardClass = `${styles.card} ${isAvailable ? styles.available : styles.unavailable}`;

  return (
    <article className={cardClass}>
      <h3 className={styles.name}>{name}</h3>
      <p className={styles.role}>{role}</p>
      <p className={styles.email}>{email}</p>
      <p className={styles.status}>{isAvailable ? "Available" : "Not available"}</p>

      <div className={styles.levelTrack}>
        <div className={styles.levelFill} style={{ width: `${level}%` }}></div>
      </div>
      <p className={styles.levelText}>Skill level: {level}%</p>

      <SkillList skills={skills} />
      {children}
      <button className={styles.button} onClick={() => onContact(name)}>
        Contact
      </button>
    </article>
  );
}

export default ProfileCard;
