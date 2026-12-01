import SkillBadge from "./SkillBadge";

function SkillList({ skills }) {
  const colors = ["#2563eb", "#059669", "#7c3aed"];

  if (skills.length === 0) {
    return <p>No skills listed</p>;
  }

  return (
    <div>
      {skills.map((skill, index) => (
        <SkillBadge key={skill} label={skill} color={colors[index]} />
      ))}
    </div>
  );
}

export default SkillList;
