import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"

export default function Navbar() {
  const { user } = useAuth()

  return (
    <nav className="bg-blue-900 text-white px-6 py-4 flex justify-between items-center sticky top-0 z-50">
      <div className="font-bold text-xl">Shikayat Seva</div>
      <div className="space-x-6 hidden md:flex">
        <Link to="/">Home</Link>
        <Link to="/submit-complaint" className="bg-yellow-500 text-black px-3 py-2 rounded">Submit Complaint</Link>
        <Link to="/track">Track Complaint</Link>
        <Link to="/testimonials">Testimonials</Link>
        <Link to="/reviews">Reviews</Link>
        <Link to="/help">Help Center</Link>
      </div>
      <div>
        {user ? (
          <Link to="/dashboard">My Profile</Link>
        ) : (
          <Link to="/login">Sign In</Link>
        )}
      </div>
    </nav>
  )
}
