// import { ReactNode } from "react"
// type Props = {
//   children: ReactNode
// }
// import { Navigate } from "react-router-dom"
// import type { User } from "firebase/auth"
// interface ProtectedRouteProps {
//   user: User | null
//   children: ReactNode
// }
// export default function ProtectedRoute({ user, children }: ProtectedRouteProps) {
//   if (!user) {
//     // redirect to login if not authenticated
//     return <Navigate to="/auth" replace />
//   }
//   return <>{children}</>
// }

// import { ReactNode } from "react"
// import { Navigate } from "react-router-dom"
// import { useAuth } from "../context/AuthContext"

// export default function ProtectedRoute({ children }: { children: ReactNode }) {
//   const { user, loading } = useAuth()

//   if (loading) return <p className="text-center mt-10">Checking authentication...</p>

//   if (!user) return <Navigate to="/login" replace />

//   return <>{children}</>
// }


// import { ReactNode } from "react"
// import { Navigate } from "react-router-dom"
// import { useAuth } from "../context/AuthContext" // Import the useAuth hook

// type Props = {
//   children: ReactNode
// }

// export default function ProtectedRoute({ children }: Props) {
//   const { user, loading } = useAuth() // Use the auth context

//   if (loading) {
//     return <div className="text-center mt-10">Loading...</div>
//   }

//   if (!user) {
//     // redirect to login if not authenticated
//     return <Navigate to="/auth" replace />
//   }
  
//   return <>{children}</>
// }

// import { ReactNode } from "react"
// import { Navigate } from "react-router-dom"
// import { useAuth } from "../context/AuthContext" // Import the useAuth hook

// type Props = {
//   children: ReactNode
// }

// export default function ProtectedRoute({ children }: Props) {
//   const { user, loading } = useAuth() // Use the auth context

//   if (loading) {
//     return <div className="text-center mt-10">Loading...</div>
//   }

//   if (!user) {
//     // redirect to login if not authenticated
//     return <Navigate to="/auth" replace />
//   }

//   return <>{children}</>
// }

import { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext"; // Import the useAuth hook

type Props = {
  children: ReactNode;
};

export default function ProtectedRoute({ children }: Props) {
  const { user, loading } = useAuth(); // Get user and loading state from the context

  if (loading) {
    return <div className="text-center mt-10">Loading...</div>;
  }

  // If there is no user, redirect to the login page
  if (!user) {
    return <Navigate to="/auth" replace />;
  }

  // If the user is authenticated, render the children
  return <>{children}</>;
}