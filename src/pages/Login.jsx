import { useState } from "react";

import {
  Link,
  useNavigate,
} from "react-router-dom";

import {
  signInWithEmailAndPassword,
} from "firebase/auth";

import { auth } from "../utils/firebase";

import {
  ADMIN_EMAIL,
  ADMIN_PASSWORD,
} from "../utils/adminConfig";

export default function Login() {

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

  const submit = async (e) => {

    e.preventDefault();

    setErr("");

    setLoading(true);

    try {

      // ADMIN LOGIN
      if (role === "admin") {

        if (
          email === ADMIN_EMAIL &&
          password === ADMIN_PASSWORD
        ) {

          localStorage.setItem(
            "adminAuth",
            "true"
          );

          navigate("/admin");

        } else {

          setErr(
            "Invalid admin credentials"
          );
        }

        setLoading(false);
        return;
      }

      // USER LOGIN
      await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      navigate("/dashboard");

    } catch (e) {

      setErr(
        "Invalid email or password"
      );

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

        <span
          className="pill"
          style={{
            display: "inline-block",
            padding: "4px 10px",
            borderRadius: 999,
            background:
              "rgba(99,102,241,0.15)",
            color: "var(--primary-2)",
            fontSize: 11,
            fontWeight: 600,
          }}
        >
          {role.toUpperCase()}
        </span>

        <h2
          className="h1"
          style={{
            fontSize: 28,
            marginTop: 12,
          }}
        >
          Welcome Back
        </h2>

        <p
          className="muted"
          style={{
            marginBottom: 20,
          }}
        >
          Sign in to continue.
        </p>

        <form onSubmit={submit}>

          <label className="label">
            Email
          </label>

          <input
            className="input"
            type="text"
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
            {loading
              ? "Signing in..."
              : "Sign In"}
          </button>

        </form>

        {
          role === "user" && (
            <div
              style={{
                marginTop: 16,
                fontSize: 14,
              }}
              className="muted"
            >
              New here?

              <Link
                to="/signup"
                style={{
                  color:
                    "var(--primary-2)",
                  marginLeft: 6,
                }}
              >
                Create account
              </Link>
            </div>
          )
        }

      </div>
    </div>
  );
}