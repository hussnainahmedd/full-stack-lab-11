import SkillBadge from './SkillBadge';

function SkillList({ skills }) {
  const colors = ['#2563eb', '#059669', '#7c3aed'];
  const listStyle = {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '6px',
  };

  if (skills.length === 0) {
    return <p>No skills listed</p>;
  }

  return (
    <div style={listStyle}>
      {skills.map((skill, index) => (
        <SkillBadge key={skill} text={skill} color={colors[index]} />
      ))}
    </div>
  );
}

export default SkillList;
