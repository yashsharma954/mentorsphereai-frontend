// import { createContext, useContext, useState, useEffect } from "react";
// import {
//   LoginUser as LoginApi,
//   logoutUser as logoutApi,
//   getCurrentUser,
// } from "../api/auth";

// const AuthContext = createContext(null);

// export function authProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true); // true jab tak hum "am I logged in?" check kar rahe hain

//   // App load hote hi check karo ki cookie se already koi session valid hai ya nahi
//   useEffect(() => {
//     async function checkauth() {
//       try {
//         const res = await getCurrentUser();
//         setUser(res.data.data);
//       } catch (err) {
//         setUser(null); // 401 aayega agar Login nahi hai — yeh normal hai
//       } finally {
//         setLoading(false);
//       }
//     }
//     checkauth();
//   }, []);

//   async function Login(email, password) {
//     const res = await LoginApi({ email, password });
//     setUser(res.data.data.user);
//     return res.data.data.user;
//   }

//   async function logout() {
//     try {
//       await logoutApi();
//     } finally {
//       setUser(null);
//     }
//   }

//   return (
//     <AuthContext.Provider value={{ user, setUser, loading, Login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useauth() {
//   const context = useContext(AuthContext);
//   if (!context) {
//     throw new Error("useauth must be used within authProvider");
//   }
//   return context;
// }

import { createContext, useContext, useState, useEffect } from "react";
import {
  LoginUser as LoginApi,
  logoutUser as logoutApi,
  getCurrentUser,
} from "../api/auth";

const AuthContext = createContext(null);

// IMPORTANT: Component naam capital letter se shuru hona zaroori hai (PascalCase),
// warna React isse HTML tag samajh leta hai, component nahi.
export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function checkAuth() {
      try {
        const res = await getCurrentUser();
        setUser(res.data.data);
      } catch (err) {
        setUser(null);
      } finally {
        setLoading(false);
      }
    }
    checkAuth();
  }, []);

  async function Login(email, password) {
    const res = await LoginApi({ email, password });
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
    <AuthContext.Provider value={{ user, setUser, loading, Login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hooks lowercase "use" se shuru hote hain (React convention), yeh sahi hai
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}