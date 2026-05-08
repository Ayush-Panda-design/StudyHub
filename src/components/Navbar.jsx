import { Link, useNavigate } from "react-router-dom";
import { logout, useAuth } from "../utils/auth.jsx";

export default function Navbar() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const role = localStorage.getItem("selectedRole");

  const onLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <div className="nav">
      <Link to={role === "admin" ? "/admin" : "/dashboard"} className="nav-logo">
        Study<span>Hub</span>
      </Link>
      <div className="row">
        {user && <span className="muted" style={{ fontSize: 13 }}>{user.email}</span>}
        {user && <button className="btn" onClick={onLogout}>Logout</button>}
      </div>
    </div>
  );
}
