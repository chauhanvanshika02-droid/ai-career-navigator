import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import CareerAdvice from "./pages/CareerAdvice";
import ResumeUpload from "./pages/ResumeUpload";
import SkillTracking from "./pages/SkillTracking";

function App() {

  return (

    <div className="min-h-screen bg-black text-white">

      <Navbar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />

        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/career-advice"
          element={
            <ProtectedRoute>
              <CareerAdvice />
            </ProtectedRoute>
          }
        />

        <Route
          path="/resume-upload"
          element={
            <ProtectedRoute>
              <ResumeUpload />
            </ProtectedRoute>
          }
        />

        <Route
          path="/skill-tracking"
          element={
            <ProtectedRoute>
              <SkillTracking />
            </ProtectedRoute>
          }
        />

      </Routes>

    </div>

  );
}

export default App;