function SkillBadge({ label, color = "#2563eb" }) {
  const badgeStyle = {
    display: "inline-block",
    padding: "4px 10px",
    margin: "0 6px 6px 0",
    borderRadius: "999px",
    backgroundColor: color,
    color: "#ffffff",
    fontSize: "13px",
  };

  return <span style={badgeStyle}>{label}</span>;
}

export default SkillBadge;
