// A practice component that shows the main JSX rules
const hour = new Date().getHours(); // computed once, outside the component

function JsxDemo() {
  const name = 'Ali';
  const year = 2026;
  const skills = ['HTML', 'CSS', 'JavaScript', 'React'];
  const isLoggedIn = true;
  const user = { first: 'Sara', last: 'Khan' };
  const formatName = (u) => `${u.first} ${u.last}`;
  const titleStyle = { color: 'teal', backgroundColor: '#e0f2fe', padding: '8px' };

  return (
    <>
      {/* This is a JSX comment */}
      <h2 style={titleStyle}>Hello, {name}!</h2>
      <p>
        Welcome to {year}. 2 + 3 = {2 + 3}
      </p>
      <p>Full name: {formatName(user)}</p>
      <p>{hour < 12 ? 'Good morning' : 'Good afternoon'}</p>
      {isLoggedIn && <p>You are logged in.</p>}

      <label htmlFor="email">Email: </label>
      <input id="email" type="email" className="field" />
      <br />

      <ul>
        {skills.map((skill) => (
          <li key={skill}>{skill}</li>
        ))}
      </ul>
    </>
  );
}

export default JsxDemo;
