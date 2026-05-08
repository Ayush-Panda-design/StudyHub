import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  createUserWithEmailAndPassword,
} from "firebase/auth";

import { auth } from "../utils/firebase";

export default function Signup() {

  const navigate = useNavigate();

  const [email, setEmail] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [err, setErr] =
    useState("");

  const [loading, setLoading] =
    useState(false);

  const role =
    localStorage.getItem(
      "selectedRole"
    );

  if (!role) {
    navigate("/role-select");
    return null;
  }

  // BLOCK ADMIN SIGNUP
  if (role === "admin") {
    navigate("/login");
    return null;
  }

  const submit = async (e) => {

    e.preventDefault();

    setErr("");
    setLoading(true);

    try {

      await createUserWithEmailAndPassword(
        auth,
        email,
        password
      );

      navigate("/dashboard");

    } catch (e) {

      setErr(e.message);

    } finally {

      setLoading(false);
    }
  };

  return (
    <div className="center-screen">

      <div
        className="card"
        style={{
          width: "100%",
          maxWidth: 420,
        }}
      >

        <span className="pill">
          USER SIGNUP
        </span>

        <h2 className="h1">
          Create Account
        </h2>

        <form onSubmit={submit}>

          <label className="label">
            Email
          </label>

          <input
            className="input"
            type="email"
            required
            value={email}
            onChange={(e) =>
              setEmail(e.target.value)
            }
          />

          <div style={{ height: 12 }} />

          <label className="label">
            Password
          </label>

          <input
            className="input"
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
          />

          {err && (
            <div className="error-text">
              {err}
            </div>
          )}

          <div style={{ height: 16 }} />

          <button
            className="btn btn-primary btn-block"
            disabled={loading}
          >
            {
              loading
                ? "Creating..."
                : "Create Account"
            }
          </button>

        </form>

        <div
          style={{
            marginTop: 16,
          }}
        >
          <Link to="/login">
            Already have an account?
          </Link>
        </div>

      </div>
    </div>
  );
}