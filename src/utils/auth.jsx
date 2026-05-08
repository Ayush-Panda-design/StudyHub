import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import {
  onAuthStateChanged,
  signOut,
} from "firebase/auth";

import { auth } from "./firebase";

const AuthCtx = createContext();

export function AuthProvider({ children }) {

  const [user, setUser] =
    useState(null);

  const [loading, setLoading] =
    useState(true);

  useEffect(() => {

    const unsub =
      onAuthStateChanged(
        auth,
        (u) => {
          setUser(u);
          setLoading(false);
        }
      );

    return unsub;

  }, []);

  return (
    <AuthCtx.Provider
      value={{
        user,
        loading,
      }}
    >
      {children}
    </AuthCtx.Provider>
  );
}

export const useAuth = () =>
  useContext(AuthCtx);

export const logout = async () => {

  localStorage.removeItem(
    "adminAuth"
  );

  await signOut(auth);
};