import { ReactNode } from "react"

type Props = {
  children: ReactNode
}

import { Navigate } from "react-router-dom"
import type { User } from "firebase/auth"

interface ProtectedRouteProps {
  user: User | null
  children: ReactNode
}

export default function ProtectedRoute({ user, children }: ProtectedRouteProps) {
  if (!user) {
    // redirect to login if not authenticated
    return <Navigate to="/auth" replace />
  }
  return <>{children}</>
}
