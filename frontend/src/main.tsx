// import React from "react"
// import ReactDOM from "react-dom/client"
// import { BrowserRouter, Routes, Route } from "react-router-dom"
// import { AuthProvider } from "./context/AuthContext"
// import "./index.css"
// import { Toaster } from "react-hot-toast"

// // Components
// import Navbar from "./components/Navbar"
// import Footer from "./components/Footer"
// import ProtectedRoute from "./components/ProtectedRoute"
// import TrackComplaints from "./pages/admin/TrackComplaints"
// import AdminLogin from "./components/AdminLogin"
// import WorkerSignup from "./components/WorkerSignup";

// // Pages
// import Dashboard from "./pages/Dashboard"
// import LoginForm from "./components/LoginForm"
// import SignupForm from "./components/SignupForm"
// import Home from "./pages/Home"
// import SubmitComplaint from "./pages/SubmitComplaint"
// import Track from "./pages/Track"
// import TestimonialsPage from "./pages/TestimonialsPage"
// import ReviewsPage from "./pages/ReviewsPage"
// import Help from "./pages/Help"
// import Login from "./pages/Login"
// import WorkerDashboard from "./pages/worker/WorkerDashboard";
// import WorkerMessage from "./pages/worker/WorkerMessage";
// function AppWrapper() {
//   return (
//     <div className="min-h-screen flex flex-col">x``
//       <Navbar />

//       {/* ✅ Toaster outside <Routes> */}
//       <Toaster position="top-center" reverseOrder={false} /> 

//       <main className="flex-grow">
//         <Routes>
//           {/* Public Routes */}
//           <Route path="/" element={<Home />} />
//           <Route path="/auth" element={<LoginForm />} />
//           <Route path="/signup" element={<SignupForm />} />
//           <Route path="/testimonials" element={<TestimonialsPage />} />
//           <Route path="/reviews" element={<ReviewsPage />} />
//           <Route path="/help" element={<Help />} />
//           <Route path="/admin-login" element={<AdminLogin />} />
//           <Route path="/worker/dashboard" element={<WorkerDashboard />} />
//           <Route path="/signup-worker" element={<WorkerSignup />} />

//           {/* Protected Routes */}
//           <Route
//             path="/submit-complaint"
//             element={
//               <ProtectedRoute>
//                 <SubmitComplaint />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/track"
//             element={
//               <ProtectedRoute>
//                 <Track />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/dashboard"
//             element={
//               <ProtectedRoute>
//                 <Dashboard />
//               </ProtectedRoute>
//             }
//           />
//           <Route
//             path="/admin/complaints"
//             element={
//               <ProtectedRoute adminOnly>
//                 <TrackComplaints />
//               </ProtectedRoute>
//             }
//           />
        
//         <Route
//           path="/worker/messages"
//           element={
//             <ProtectedRoute>
//               <WorkerMessage />
//             </ProtectedRoute>
//           }
//         />
//         </Routes>

//       </main>

//       <Footer />
//     </div>
//   );
// }


// ReactDOM.createRoot(document.getElementById("root")!).render(
//   <React.StrictMode>
//     <BrowserRouter>
//       <AuthProvider>
//         <AppWrapper />
//       </AuthProvider>
//     </BrowserRouter>
//   </React.StrictMode>
// )

import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { AuthProvider } from "./context/AuthContext"
import "./index.css"
import { Toaster } from "react-hot-toast"

// Layouts
import CitizenLayout from "./layouts/CitizenLayout"
import WorkerLayout from "./layouts/WorkerLayout"
import AdminLayout from "./layouts/AdminLayout"
// Components
import ProtectedRoute from "./components/ProtectedRoute"
import TrackComplaints from "./pages/admin/TrackComplaints"
import AdminLogin from "./components/AdminLogin"
import WorkerSignup from "./components/WorkerSignup"

// Citizen Pages
import Dashboard from "./pages/Dashboard"
import LoginForm from "./components/LoginForm"
import SignupForm from "./components/SignupForm"
import Home from "./pages/Home"
import SubmitComplaint from "./pages/SubmitComplaint"
import Track from "./pages/Track"
import TestimonialsPage from "./pages/TestimonialsPage"
import ReviewsPage from "./pages/ReviewsPage"
import Help from "./pages/Help"

// Worker Pages
import WorkerDashboard from "./pages/worker/WorkerDashboard"
import WorkerMessage from "./pages/worker/WorkerMessage"

function AppWrapper() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* ✅ Global toast */}
      <Toaster position="top-center" reverseOrder={false} />

      <main className="flex-grow">
        <Routes>
          {/* 🌐 Citizen layout (Navbar + Footer) */}
          <Route element={<CitizenLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<LoginForm />} />
            <Route path="/signup" element={<SignupForm />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/help" element={<Help />} />

            {/* Citizen Protected Routes */}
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
          </Route>

          {/* 👷 Worker layout (NavbarWorker + Footer) */}
          <Route element={<WorkerLayout />}>
            <Route path="/worker/dashboard" element={<WorkerDashboard />} />
            <Route
              path="/worker/messages"
              element={
                <ProtectedRoute>
                  <WorkerMessage />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* 🧑‍💼 Admin routes ( navbar/footer) */}
          <Route element={<AdminLayout />}>
          <Route path="/admin/complaints" element={
            <ProtectedRoute adminOnly>
              <TrackComplaints />
            </ProtectedRoute>
          } />
        </Route>
          <Route path="/admin-login" element={<AdminLogin />} />
          <Route
            path="/admin/complaints"
            element={
              <ProtectedRoute adminOnly>
                <TrackComplaints />
              </ProtectedRoute>
            }
          />

          {/* 👷 Worker signup (no layout) */}
          <Route path="/signup-worker" element={<WorkerSignup />} />
        </Routes>
      </main>
    </div>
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
