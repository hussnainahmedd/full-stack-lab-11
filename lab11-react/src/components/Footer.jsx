// Inline style object defined outside the component
const footerStyle = {
  textAlign: 'center',
  padding: '16px',
  color: '#6b7280',
  fontSize: '0.85rem',
};

// Computed once, outside the component (a component should not call impure functions while rendering)
const year = new Date().getFullYear();

function Footer() {
  return <footer style={footerStyle}>&copy; {year} CS-301L Course Dashboard</footer>;
}

export default Footer;
