import { createContext, useContext, useState, useEffect } from "react";
import {
  loginUser as loginApi,
  logoutUser as logoutApi,
  getCurrentUser,
} from "../api/auth";

const authcontext = createContext(null);

export function authProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true); // true jab tak hum "am I logged in?" check kar rahe hain

  // App load hote hi check karo ki cookie se already koi session valid hai ya nahi
  useEffect(() => {
    async function checkauth() {
      try {
        const res = await getCurrentUser();
        setUser(res.data.data);
      } catch (err) {
        setUser(null); // 401 aayega agar login nahi hai — yeh normal hai
      } finally {
        setLoading(false);
      }
    }
    checkauth();
  }, []);

  async function login(email, password) {
    const res = await loginApi({ email, password });
    setUser(res.data.data.user);
    return res.data.data.user;
  }

  async function logout() {
    try {
      await logoutApi();
    } finally {
      setUser(null);
    }
  }

  return (
    <authcontext.Provider value={{ user, setUser, loading, login, logout }}>
      {children}
    </authcontext.Provider>
  );
}

export function useauth() {
  const context = useContext(authcontext);
  if (!context) {
    throw new Error("useauth must be used within authProvider");
  }
  return context;
}