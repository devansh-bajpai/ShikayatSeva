import { Link, useNavigate } from "react-router-dom"
import { useState } from "react"
import { signOut } from "firebase/auth"
import { auth } from "../firebase"

export default function AdminNavbar() {
  const navigate = useNavigate()
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLogout = async () => {
    await signOut(auth)
    navigate("/admin-login")
  }

  return (
    <nav className="bg-gray-900 text-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          {/* Logo / Title */}
          <Link
            to="/admin/complaints"
            className="text-xl font-bold tracking-wide hover:text-blue-400 transition"
          >
            Admin Dashboard
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-6 items-center">
            <Link
              to="/admin/complaints"
              className="hover:text-blue-400 transition"
            >
              Complaints
            </Link>
            <Link to="/" className="hover:text-blue-400 transition">
              Back to Home
            </Link>
            <button
              onClick={handleLogout}
              className="bg-red-600 hover:bg-red-700 text-white px-4 py-1 rounded-lg"
            >
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden focus:outline-none"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
              className="w-6 h-6"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="md:hidden bg-gray-800 border-t border-gray-700 px-4 py-3 space-y-3">
          <Link
            to="/admin/complaints"
            className="block text-gray-200 hover:text-blue-400"
            onClick={() => setMenuOpen(false)}
          >
            Complaints
          </Link>
          <Link
            to="/"
            className="block text-gray-200 hover:text-blue-400"
            onClick={() => setMenuOpen(false)}
          >
            Back to Home
          </Link>
          <button
            onClick={handleLogout}
            className="w-full bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg"
          >
            Logout
          </button>
        </div>
      )}
    </nav>
  )
}
