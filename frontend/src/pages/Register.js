function Register() {
  const handleRegister = async e => {
    e.preventDefault();

    const name = e.target.name.value;
    const email = e.target.email.value;
    const password = e.target.password.value;

    const res = await fetch("http://localhost:5000/api/auth/register", {
      method: "POST",
      headers: {"Content-Type": "application/json"},
      body: JSON.stringify({name, email, password})
    });

    const data = await res.json();

    if (res.ok) {
      alert("Registered successfully. Please login.");
      window.location = "/login";
    } else {
      alert(data.message || "Registration failed");
    }
  };

  return (
    <div className="auth-container">
      <div className="auth-card">
        <h1 className="logo">
          Category<span>Hub</span>
        </h1>
        <p className="subtitle">Create your account</p>

        <form onSubmit={handleRegister}>
          <input name="name" placeholder="Name" required/>
          <input name="email" placeholder="Email" required/>
          <input
            name="password"
            type="password"
            placeholder="Password"
            required
          />
          <button type="submit">Register</button>
        </form>

        <p style={{marginTop:"12px",fontSize:"14px"}}>
          Already have an account? <a href="/">Login</a>
        </p>
      </div>
    </div>
  );
}

export default Register;
