// Reusable progress bar: the width and colour come from props
function ProgressBar({ percent, label = 'Course progress', color = '#2563eb' }) {
  const trackStyle = {
    height: '8px',
    overflow: 'hidden',
    background: '#e5e7eb',
    borderRadius: '999px',
  };

  const barStyle = {
    width: `${percent}%`,
    height: '100%',
    background: color,
  };

  const labelStyle = {
    margin: 0,
    fontSize: '0.9rem',
    color: '#6b7280',
  };

  return (
    <>
      <div style={trackStyle}>
        <div style={barStyle} />
      </div>
      <p style={labelStyle}>
        {label}: {percent}%
      </p>
    </>
  );
}

export default ProgressBar;
