import React from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import { useEffect, useState } from "react"
import { onAuthStateChanged, type User } from "firebase/auth"
import App from "./App"
import LoginForm from "./components/LoginForm"
import SignupForm from "./components/SignupForm"
import ProtectedRoute from "./components/ProtectedRoute"
import { auth } from "./firebase"
import "./index.css"

function AppWrapper() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser)
      setLoading(false)
    })
    return () => unsubscribe()
  }, [])

  if (loading) {
    return <p className="text-center mt-10">Loading...</p>
  }

  return (
    <ProtectedRoute user={user}>
      {user && <App user={user} />}   {/* ✅ now passes user into App */}
    </ProtectedRoute>
  )
}

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/auth" element={<LoginForm />} />
        <Route path="/signup" element={<SignupForm />} />
        <Route path="/" element={<AppWrapper />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
)
