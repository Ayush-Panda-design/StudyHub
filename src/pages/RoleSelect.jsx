import { useNavigate } from "react-router-dom";

export default function RoleSelect() {
  const navigate = useNavigate();

  const choose = (role) => {
    localStorage.setItem("selectedRole", role);
    navigate("/login");
  };

  return (
    <div className="center-screen">
      <div style={{ width: "100%", maxWidth: 800 }}>
        <div style={{ textAlign: "center", marginBottom: 32 }}>
          <div className="hero" style={{ padding: 0 }}>
            <span className="pill">Step 1 of 2</span>
            <h1 className="h1" style={{ fontSize: 40 }}>Choose Your Role</h1>
            <p className="muted">Select how you want to use StudyHub today.</p>
          </div>
        </div>
        <div className="role-grid">
          <div className="role-card" onClick={() => choose("admin")}>
            <div className="role-emoji">👨‍💼</div>
            <div className="role-title">Admin</div>
            <div className="role-sub">Manage subjects, PDFs, videos & topics</div>
          </div>
          <div className="role-card" onClick={() => choose("user")}>
            <div className="role-emoji">👨‍🎓</div>
            <div className="role-title">User</div>
            <div className="role-sub">Access study materials & learn</div>
          </div>
        </div>
      </div>
    </div>
  );
}
