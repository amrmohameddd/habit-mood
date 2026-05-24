import { Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";

// Pages
import Home from "../pages/Home/Home";
import About from "../pages/About/About";
import Login from "../pages/Login/Login";
import Register from "../pages/Register/Register";
import Analysis from "../pages/Analysis/Analysis";
import Dashboard from "../pages/Dashboard/Dashboard";
import Profile from "../pages/Profile/Profile";
import EditProfile from "../pages/Profile/EditProfile/EditProfile";
import ChangePassword from "../pages/Profile/ChangePassword/ChangePassword";
import NotFound from "../pages/NotFound/NotFound";
import AnalysisHistory from "../pages/AnalysisHistory/AnalysisHistory";

// Lazy pages
const SensorDashboard = lazy(() => import("../pages/SensorDashboard"));

// Layout
import ProtectedLayout from "../components/ProtectedLayout/ProtectedLayout";

function AppRoutes() {
  return (
    <Routes>
      {/* ============== Public ================ */}
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />

      {/* ============== Protected ================ */}
      <Route element={<ProtectedLayout />}>
        <Route path="/analysis" element={<Analysis />} />
        <Route path="/analysis-history" element={<AnalysisHistory />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/sensor-dashboard" element={<Suspense fallback={<div>Loading...</div>}><SensorDashboard /></Suspense>} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/profile/edit" element={<EditProfile />} />
        <Route path="/profile/change-password" element={<ChangePassword />} />
      </Route>

      {/* ============== Not Found ================ */}
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

export default AppRoutes;