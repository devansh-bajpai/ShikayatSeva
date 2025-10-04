import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import "./index.css"

// Components
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import ProtectedRoute from "./components/ProtectedRoute"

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



ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <AuthProvider>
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
          </Routes>
          <Footer />
        </>
      </AuthProvider>
    </BrowserRouter>
  </React.StrictMode>
)
