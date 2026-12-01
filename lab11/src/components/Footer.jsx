const currentYear = new Date().getFullYear();

function Footer() {
  const footerStyle = {
    textAlign: "center",
    padding: "24px 16px",
    color: "#4b5563",
  };

  return <footer style={footerStyle}>© {currentYear} Developer Profiles. All rights reserved.</footer>;
}

export default Footer;
