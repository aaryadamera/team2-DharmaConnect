
import { useState } from "react";
import { Leaf, LockKeyhole, UserRound, ArrowRight } from "lucide-react";
import { demoUsers } from "../data/demoData";

function Login({ onLogin }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const user = demoUsers.find(
      (item) =>
        item.username === username &&
        item.password === password
    );

    if (!user) {
      setError("Invalid username or password.");
      return;
    }

    onLogin(user);
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-logo">
          <Leaf size={30} />
        </div>

        <h1 className="auth-title">DharmaConnect AI</h1>

        <p className="auth-description">
          Empowering entrepreneurs with intelligent insights,
          regional product recommendations and AI assistance.
        </p>

        <form className="auth-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Username</label>
            <div style={{ position: "relative" }}>
              <UserRound
                size={18}
                style={{
                  position: "absolute",
                  left: 13,
                  top: 13,
                  color: "#77847C"
                }}
              />
              <input
                className="form-input"
                style={{ paddingLeft: 42 }}
                type="text"
                placeholder="Enter your username"
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                required
              />
            </div>
          </div>

          <div className="form-group">
            <label className="form-label">Password</label>
            <div style={{ position: "relative" }}>
              <LockKeyhole
                size={18}
                style={{
                  position: "absolute",
                  left: 13,
                  top: 13,
                  color: "#77847C"
                }}
              />
              <input
                className="form-input"
                style={{ paddingLeft: 42 }}
                type="password"
                placeholder="Enter your password"
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                required
              />
            </div>
          </div>

          {error && (
            <p style={{ color: "#D65A5A", fontSize: 13 }}>
              {error}
            </p>
          )}

          <button className="btn btn-primary auth-submit" type="submit">
            Sign in <ArrowRight size={17} />
          </button>
        </form>

        <div style={{
          marginTop: 24,
          padding: 14,
          background: "#F4F7F5",
          borderRadius: 12,
          fontSize: 12,
          color: "#77847C",
          lineHeight: 1.8
        }}>
          <strong>Demo access</strong>
          <br />
          DLE: dle_demo / demo123
          <br />
          Admin: admin_demo / admin123
        </div>

        <p style={{
          marginTop: 22,
          textAlign: "center",
          color: "#77847C",
          fontSize: 11
        }}>
          Prototype demonstration · Demo credentials only
        </p>
      </div>
    </div>
  );
}

export default Login;
