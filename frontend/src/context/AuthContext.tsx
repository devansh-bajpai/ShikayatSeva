import { createContext, useContext, useEffect, useState, ReactNode } from "react"
import { onAuthStateChanged, User } from "firebase/auth"
import { auth, db } from "../firebase"
import { doc, getDoc } from "firebase/firestore"

interface AppUser extends User {
  role?: "admin" | "citizen" | "worker" | "manager"
}
interface AuthContextType {
  user: AppUser | null
  loading: boolean
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  loading: true,
})

export const useAuth = () => useContext(AuthContext)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        const fetchUserRole = async () => {
          try {
            const userRef = doc(db, "users", firebaseUser.uid)
            const userSnap = await getDoc(userRef)
            const role = userSnap.exists() ? userSnap.data().role : "citizen"
            setUser({ ...firebaseUser, role } as AppUser)
          } catch (error) {
            console.error("Error fetching user role:", error)
            setUser({ ...firebaseUser, role: "citizen" } as AppUser)
          } finally {
            setLoading(false)
            }
        }

        fetchUserRole()
      } else {
        setUser(null)
        setLoading(false)
      }
    })
    return () => unsubscribe()
  }, [])

  return (
    <AuthContext.Provider value={{ user, loading }}>
      {children}
    </AuthContext.Provider>
  )
}
