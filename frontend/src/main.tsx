import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import "./index.css"

// Components
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import ProtectedRoute from "./components/ProtectedRoute"
import TrackComplaints from "./pages/admin/TrackComplaints"
import AdminLogin from "./components/AdminLogin"
// Pages
import Dashboard from "./pages/Dashboard"
import LoginForm from "./components/LoginForm"
import SignupForm from "./components/SignupForm"
import Home from "./pages/Home"
import SubmitComplaint from "./pages/SubmitComplaint"
import Track from "./pages/Track"
import TestimonialsPage from "./pages/TestimonialsPage"
import ReviewsPage from "./pages/ReviewsPage"
import Help from "./pages/Help"
// import Login from "./pages/Login"
function AppWrapper() {
  return (
    <>
      <Navbar />
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<Home />} />
        <Route path="/auth" element={<LoginForm />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/testimonials" element={<TestimonialsPage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/help" element={<Help />} />
        <Route path="/admin-login" element={<AdminLogin />} />
        {/* Protected Routes */}
        <Route
          path="/submit-complaint"
          element={
            <ProtectedRoute>
              <SubmitComplaint />
            </ProtectedRoute>
          }
        />
        <Route
          path="/track"
          element={
            <ProtectedRoute>
              <Track />
            </ProtectedRoute>
          }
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
          path="/admin/complaints"
          element={
            <ProtectedRoute adminOnly>
              <TrackComplaints />
            </ProtectedRoute>
          }
        />
        

      </Routes>
      <Footer />
    </>
  )
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <AppWrapper />
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
