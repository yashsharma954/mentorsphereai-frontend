import { Routes, Route } from "react-router-dom";
import { authProvider } from "./context/authcontext";
import protectedroute from "./components/protectedroute";
import home from "./pages/home";
import login from "./pages/login";
import register from "./pages/register";
import dashboard from "./pages/dashboard";
import discover from "./pages/discover";
import connections from "./pages/connections";
import messages from "./pages/messages";
import resources from "./pages/resources";
import bookings from "./pages/bookings";
import profile from "./pages/profile";
import userprofile from "./pages/userprofile";
import notfound from "./pages/notfound";

function App() {
  return (
    <authProvider>
      <Routes>
        <Route path="/" element={<home />} />
        <Route path="/login" element={<login />} />
        <Route path="/register" element={<register />} />

        {/* Yeh sab routes login ke bina accessible nahi honge */}
        <Route path="/dashboard" element={<protectedroute><dashboard /></protectedroute>} />
        <Route path="/discover" element={<protectedroute><discover /></protectedroute>} />
        <Route path="/connections" element={<protectedroute><connections /></protectedroute>} />
        <Route path="/messages" element={<protectedroute><messages /></protectedroute>} />
        <Route path="/resources" element={<protectedroute><resources /></protectedroute>} />
        <Route path="/bookings" element={<protectedroute><bookings /></protectedroute>} />
        <Route path="/profile" element={<protectedroute><profile /></protectedroute>} />
        <Route path="/users/:userId" element={<protectedroute><userprofile /></protectedroute>} />

        <Route path="*" element={<notfound />} />
      </Routes>
    </authProvider>
  );
}

export default App;