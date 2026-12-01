import ProfileCard from './ProfileCard';
import styles from './ProfileList.module.css';

function ProfileList({ profiles, onContact }) {
  if (profiles.length === 0) {
    return <p>No profiles available.</p>;
  }

  return (
    <section className={styles.grid}>
      {profiles.map((profile) => (
        <ProfileCard
          key={profile.id}
          name={profile.name}
          role={profile.role}
          level={profile.level}
          isAvailable={profile.isAvailable}
          skills={profile.skills}
          email={profile.email}
          onContact={onContact}
        >
          {profile.id === 1 && <p>Mentor of the month</p>}
        </ProfileCard>
      ))}
    </section>
  );
}

export default ProfileList;
