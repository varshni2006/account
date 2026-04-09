import { useState } from "react";

function Register() {
  const [fullname, setFullname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [agree, setAgree] = useState(false);
  const [message, setMessage] = useState("");

  const registerUser = (e) => {
    e.preventDefault();

    if (
      fullname === "" ||
      email === "" ||
      phone === "" ||
      password === "" ||
      confirmPassword === ""
    ) {
      setMessage("Please fill all fields!");
      return;
    }

    if (!agree) {
      setMessage("Please accept Terms & Conditions!");
      return;
    }

    if (password !== confirmPassword) {
      setMessage("Passwords do not match!");
      return;
    }

    const userData = {
      fullname,
      email,
      phone,
      password,
    };

    localStorage.setItem("registeredUser", JSON.stringify(userData));

    alert("Registration successful!");
    setFullname("");
    setEmail("");
    setPhone("");
    setPassword("");
    setConfirmPassword("");
    setAgree(false);
    setMessage("");
  };

  return (
    <div className="form-container">
      <div className="register-card">
        <h1>Create Account</h1>
        <hr />

        <form onSubmit={registerUser}>
          <div className="input-group">
            <label>Full Name</label>
            <input
              type="text"
              placeholder="Enter your name"
              value={fullname}
              onChange={(e) => setFullname(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Phone</label>
            <input
              type="tel"
              placeholder="Enter phone number"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <div className="terms">
            <input
              type="checkbox"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
            />
            <label>
              I agree to <a href="#">Terms & Conditions</a>
            </label>
          </div>

          <button type="submit" className="register-btn">
            Register
          </button>

          <p id="message">{message}</p>
        </form>

        <hr />
        <p className="login-text">
          Already have an account? <a href="/">Login</a>
        </p>
      </div>
    </div>
  );
}

export default Register;
