import { createContext, useContext, useEffect, useMemo, useState } from "react";

const AuthCtx = createContext(null);
const LS_KEY = "auth:v1";

const load = () => {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || "{}");
  } catch {
    return {};
  }
};
const save = (data) => localStorage.setItem(LS_KEY, JSON.stringify(data));

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(load().user || null);
  const [token, setToken] = useState(load().token || null);
  const isAuthenticated = !!token;

  useEffect(() => {
    save({ user, token });
  }, [user, token]);

  // TODO: Replace with your backend endpoints: /api/auth/login & /api/auth/register
  const login = async ({ email, password }) => {
    if (!email || !password) throw new Error("Email and password are required");
    // const res = await fetch("/api/auth/login", { method:"POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email, password }) });
    // const data = await res.json(); if (!res.ok) throw new Error(data.message || "Login failed");
    await new Promise((r) => setTimeout(r, 400)); // demo delay
    const fakeUser = { id: "u1", name: email.split("@")[0] || "User", email };
    const fakeToken = "fake-jwt";
    setUser(fakeUser);
    setToken(fakeToken);
    return { user: fakeUser, token: fakeToken };
  };

  const signup = async ({ name, email, password }) => {
    if (!name || !email || !password) throw new Error("All fields required");
    // const res = await fetch("/api/auth/register", { method:"POST", headers:{"Content-Type":"application/json"}, body: JSON.stringify({ name, email, password })});
    // const data = await res.json(); if (!res.ok) throw new Error(data.message || "Sign up failed");
    await new Promise((r) => setTimeout(r, 400)); // demo
    // After signup, auto-login:
    return login({ email, password });
  };

  const logout = async () => {
    setUser(null);
    setToken(null);
    // Optionally call backend /logout
  };

  const value = useMemo(
    () => ({ user, token, isAuthenticated, login, signup, logout }),
    [user, token, isAuthenticated]
  );

  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
};

export const useAuth = () => useContext(AuthCtx);