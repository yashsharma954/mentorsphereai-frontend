import { Routes, Route } from "react-router-dom";
import { AuthProvider } from "./context/AuthContext";
import ProtectedRoute from "./components/ProtectedRoute";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Discover from "./pages/Discover";
import Connections from "./pages/Connections";
import Messages from "./pages/Messages";
import Resources from "./pages/Resources";
import Bookings from "./pages/Bookings";
import Profile from "./pages/Profile";
import Userprofile from "./pages/Userprofile";
import NotFound from "./pages/NotFound";

function App() {
  return (
    <AuthProvider>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Login" element={<Login />} />
        <Route path="/Register" element={<Register />} />

        {/* Yeh sab routes Login ke bina accessible nahi honge */}
        <Route path="/Dashboard" element={<ProtectedRoute><Dashboard /></ProtectedRoute>} />
        <Route path="/Discover" element={<ProtectedRoute><Discover /></ProtectedRoute>} />
        <Route path="/Connections" element={<ProtectedRoute><Connections /></ProtectedRoute>} />
        <Route path="/Messages" element={<ProtectedRoute><Messages /></ProtectedRoute>} />
        <Route path="/Resources" element={<ProtectedRoute><Resources /></ProtectedRoute>} />
        <Route path="/Bookings" element={<ProtectedRoute><Bookings /></ProtectedRoute>} />
        <Route path="/Profile" element={<ProtectedRoute><Profile /></ProtectedRoute>} />
        <Route path="/users/:userId" element={<ProtectedRoute><Userprofile /></ProtectedRoute>} />

        <Route path="*" element={<NotFound />} />
      </Routes>
    </AuthProvider>
  );
}

export default App;