import {
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import {
  useAuth,
} from "./utils/auth.jsx";

import RoleSelect from "./pages/RoleSelect.jsx";
import Login from "./pages/Login.jsx";
import Signup from "./pages/Signup.jsx";
import MainDashboard from "./pages/MainDashboard.jsx";
import SubjectPage from "./pages/SubjectPage.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";

function Protected({
  children,
  adminOnly = false,
}) {

  const {
    user,
    loading,
  } = useAuth();

  const adminAuth =
    localStorage.getItem(
      "adminAuth"
    );

  if (loading) {
    return (
      <div className="center-screen">
        Loading...
      </div>
    );
  }

  // ADMIN ROUTE
  if (adminOnly) {

    if (adminAuth !== "true") {
      return (
        <Navigate
          to="/login"
          replace
        />
      );
    }

    return children;
  }

  // USER ROUTE
  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  return children;
}

export default function App() {

  return (
    <Routes>

      <Route
        path="/"
        element={
          <Navigate
            to="/role-select"
            replace
          />
        }
      />

      <Route
        path="/role-select"
        element={<RoleSelect />}
      />

      <Route
        path="/login"
        element={<Login />}
      />

      <Route
        path="/signup"
        element={<Signup />}
      />

      <Route
        path="/dashboard"
        element={
          <Protected>
            <MainDashboard />
          </Protected>
        }
      />

      <Route
        path="/subject/:id"
        element={
          <Protected>
            <SubjectPage />
          </Protected>
        }
      />

      <Route
        path="/admin"
        element={
          <Protected adminOnly>
            <AdminDashboard />
          </Protected>
        }
      />

    </Routes>
  );
}