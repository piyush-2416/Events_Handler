import { createContext, useContext, useEffect, useState } from "react";

// VITE_API_URL ke end mein /api hona chahiye (neeche dekho)
const API = `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/auth`;const AuthContext = createContext(null);

// Poore app me user ki login state yahan se milegi
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null); // { id, name, email, role }
  const [loading, setLoading] = useState(true); // page refresh pe token check hone tak true

  // App khulte hi: agar token saved hai to user ki info le aao
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setLoading(false);
      return;
    }

    fetch(`${API}/me`, { headers: { Authorization: `Bearer ${token}` } })
      .then((res) => (res.ok ? res.json() : Promise.reject()))
      .then((data) => setUser(data.user))
      .catch(() => localStorage.removeItem("token")) // token expire/invalid
      .finally(() => setLoading(false));
  }, []);

  // Signup aur login dono ka common helper
  const authRequest = async (path, body) => {
    const res = await fetch(`${API}/${path}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.error || "Kuch galat ho gaya");

    localStorage.setItem("token", data.token);
    setUser(data.user);
    return data.user;
  };

  const signup = (name, email, password, role) =>
    authRequest("signup", { name, email, password, role });
  const login = (email, password) => authRequest("login", { email, password });

  // const logout = () => {
  //   localStorage.removeItem("token");
  //   setUser(null);
  // };
const logout = () => {
  localStorage.removeItem("token");
  setUser(null);
  window.location.replace("/"); // full reload, seedha Auth page khulega
};
  return (
    <AuthContext.Provider value={{ user, loading, signup, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Kisi bhi component me: const { user, login, logout } = useAuth();
export const useAuth = () => useContext(AuthContext);
