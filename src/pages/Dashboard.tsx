import { useAuth } from "../context/AuthContext"
import { signOut } from "firebase/auth"
import { auth } from "../firebase"

export default function Dashboard() {
  const { user } = useAuth()
  console.log("Dashboard user:", user)
  if (!user) return <p className="text-center mt-10">No user data found.</p>

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-4">
      <h1 className="text-2xl font-bold">Welcome to your Dashboard</h1>
      <p className="text-lg">Logged in as: <span className="font-semibold">{user.email}</span></p>
      
      <div className="flex space-x-4 mt-6">
        <button className="px-4 py-2 bg-blue-500 text-white rounded">
          My Complaints
        </button>
        <button className="px-4 py-2 bg-green-500 text-white rounded">
          Profile Settings
        </button>
        <button
          onClick={() => signOut(auth)}
          className="px-4 py-2 bg-red-600 text-white rounded"
        >
          Logout
        </button>
      </div>
    </div>
  )
}
