

// import React from "react"
// import ReactDOM from "react-dom/client"
// import { BrowserRouter, Routes, Route } from "react-router-dom"
// import { AuthProvider } from "./context/AuthContext"
// import "./index.css"
// import { Toaster } from "react-hot-toast"

// // Layouts
// import CitizenLayout from "./layouts/CitizenLayout"
// import WorkerLayout from "./layouts/WorkerLayout"
// import AdminLayout from "./layouts/AdminLayout"
// // Components
// import ProtectedRoute from "./components/ProtectedRoute"
// //import TrackComplaints from "./pages/admin/TrackComplaints"
// import AdminLogin from "./components/AdminLogin"
// import WorkerSignup from "./components/WorkerSignup"

// // Citizen Pages
// import Dashboard from "./pages/Dashboard"
// import LoginForm from "./components/LoginForm"
// import SignupForm from "./components/SignupForm"
// import Home from "./pages/Home"
// import SubmitComplaint from "./pages/SubmitComplaint"
// import Track from "./pages/Track"
// import TestimonialsPage from "./pages/TestimonialsPage"
// import ReviewsPage from "./pages/ReviewsPage"
// import Help from "./pages/Help"
// import AdminAssign from "./pages/admin/AdminAssign"
// // Worker Pages
// import WorkerDashboard from "./pages/worker/WorkerDashboard"
// import WorkerMessage from "./pages/worker/WorkerMessage"

// function AppWrapper() {
//   return (
//     <div className="min-h-screen flex flex-col">
//       {/* ✅ Global toast */}
//       <Toaster position="top-center" reverseOrder={false} />

//       <main className="flex-grow">
//         <Routes>
//           {/* 🌐 Citizen layout (Navbar + Footer) */}
//           <Route element={<CitizenLayout />}>
//             <Route path="/" element={<Home />} />
//             <Route path="/auth" element={<LoginForm />} />
//             <Route path="/signup" element={<SignupForm />} />
//             <Route path="/testimonials" element={<TestimonialsPage />} />
//             <Route path="/reviews" element={<ReviewsPage />} />
//             <Route path="/help" element={<Help />} />

//             {/* Citizen Protected Routes */}
//             <Route
//               path="/submit-complaint"
//               element={
//                 <ProtectedRoute>
//                   <SubmitComplaint />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/track"
//               element={
//                 <ProtectedRoute>
//                   <Track />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/dashboard"
//               element={
//                 <ProtectedRoute>
//                   <Dashboard />
//                 </ProtectedRoute>
//               }
//             />
//           </Route>

//           {/* 👷 Worker layout (NavbarWorker + Footer) */}
//           <Route element={<WorkerLayout />}>
//             <Route path="/worker/dashboard" element={<WorkerDashboard />} />
//             <Route
//               path="/worker/messages"
//               element={
//                 <ProtectedRoute>
//                   <WorkerMessage />
//                 </ProtectedRoute>
//               }
//             />
//           </Route>

//           {/* 🧑‍💼 Admin routes ( navbar/footer) */}
//           <Route element={<AdminLayout />}>
//           <Route path="/admin/complaints" element={
//             <ProtectedRoute adminOnly>
//               <TrackComplaints />
//             </ProtectedRoute>
//           } />
//           </Route>
//             <Route path="/admin-login" element={<AdminLogin />} />
//             <Route
//               path="/admin/complaints"
//               element={
//                 <ProtectedRoute adminOnly>
//                   <TrackComplaints />
//                 </ProtectedRoute>
//               }
//             />
//             <Route
//               path="/admin/assign"
//               element={
//                 <ProtectedRoute adminOnly>
//                   <AdminAssign />
//                 </ProtectedRoute>
//               }
//             />

//           {/* 👷 Worker signup (no layout) */}
//           <Route path="/signup-worker" element={<WorkerSignup />} />
//         </Routes>
//       </main>
//     </div>
//   )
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
import AdminLogin from "./components/AdminLogin"
import WorkerSignup from "./components/WorkerSignup"

// Citizen Pages
import Home from "./pages/Home"
import LoginForm from "./components/LoginForm"
import SignupForm from "./components/SignupForm"
import Dashboard from "./pages/Dashboard"
import SubmitComplaint from "./pages/SubmitComplaint"
import Track from "./pages/Track"
import TestimonialsPage from "./pages/TestimonialsPage"
import ReviewsPage from "./pages/ReviewsPage"
import Help from "./pages/Help"

// Worker Pages
import WorkerDashboard from "./pages/worker/WorkerDashboard"
import WorkerMessage from "./pages/worker/WorkerMessage"

// Admin Pages
import TrackComplaints from "./pages/admin/TrackComplaints"
import AdminAssign from "./pages/admin/AdminAssign"

function AppWrapper() {
  return (
    <div className="min-h-screen flex flex-col">
      {/* ✅ Global toast notifications */}
      <Toaster position="top-center" reverseOrder={false} />

      <main className="flex-grow">
        <Routes>

          {/* 🌐 Citizen Routes */}
          <Route element={<CitizenLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/auth" element={<LoginForm />} />
            <Route path="/signup" element={<SignupForm />} />
            <Route path="/testimonials" element={<TestimonialsPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="/help" element={<Help />} />

            {/* 🔒 Protected Citizen Routes */}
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

          {/* 👷 Worker Routes */}
          <Route element={<WorkerLayout />}>
            <Route
              path="/worker/dashboard"
              element={
                <ProtectedRoute>
                  <WorkerDashboard />
                </ProtectedRoute>
              }
            />
            <Route
              path="/worker/messages"
              element={
                <ProtectedRoute>
                  <WorkerMessage />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* 🧑‍💼 Admin Routes */}
          <Route element={<AdminLayout />}>
            <Route
              path="/admin/complaints"
              element={
                <ProtectedRoute adminOnly>
                  <TrackComplaints />
                </ProtectedRoute>
              }
            />
            <Route
              path="/admin/assign"
              element={
                <ProtectedRoute adminOnly>
                  <AdminAssign />
                </ProtectedRoute>
              }
            />
          </Route>

          {/* 🔐 Admin Login (no layout) */}
          <Route path="/admin-login" element={<AdminLogin />} />

          {/* 👷 Worker Signup (no layout) */}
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
