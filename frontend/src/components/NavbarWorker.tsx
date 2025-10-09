import { Link, useNavigate } from "react-router-dom"
import { signOut } from "firebase/auth"
import { auth } from "../firebase"
import { useAuth } from "../context/AuthContext"

export default function NavbarWorker() {
  const navigate = useNavigate()
  const { user } = useAuth()

  const handleLogout = async () => {
    await signOut(auth)
    navigate("/auth")
  }

  return (
    <nav className="bg-gray-800 text-white px-6 py-3 flex justify-between items-center shadow-md">
      <div className="flex items-center space-x-4">
        <span className="font-bold text-xl text-blue-300">Worker Panel</span>
        <Link
          to="/worker/dashboard"
          className="hover:text-blue-400 transition"
        >
          Dashboard
        </Link>
        <Link
          to="/worker/messages"
          className="hover:text-blue-400 transition"
        >
          Messages
        </Link>
      </div>

      <div className="flex items-center space-x-3">
        {user && <span className="text-sm">Hi, {user.email}</span>}
        <button
          onClick={handleLogout}
          className="bg-blue-600 hover:bg-blue-700 px-3 py-1 rounded text-sm transition"
        >
          Logout
        </button>
      </div>
    </nav>
  )
}
