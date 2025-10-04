import { signOut } from "firebase/auth"
import { auth } from "./firebase"
import type { User } from "firebase/auth"

type Props = { user: User }

export default function App({ user }: Props) {
  const handleLogout = async () => {
    await localStorage.clear()
    await signOut(auth)
  }

  return (
    <div className="flex flex-col items-center justify-center h-screen space-y-4">
      <h2 className="text-xl font-bold">Welcome, {user.email}</h2>
      <button
        onClick={handleLogout}
        className="px-4 py-2 bg-red-500 text-white rounded"
      >
        Logout
      </button>
    </div>
  )
}