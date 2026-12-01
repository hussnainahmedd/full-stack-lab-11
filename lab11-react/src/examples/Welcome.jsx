// A small component that receives props
function Welcome({ name, role = 'Student', children }) {
  return (
    <section>
      <h3>Welcome, {name}!</h3>
      <p>Role: {role}</p>
      {children}
    </section>
  );
}

export default Welcome;
