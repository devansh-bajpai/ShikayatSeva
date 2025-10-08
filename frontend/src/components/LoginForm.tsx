// import { useForm } from "react-hook-form"
// import { signInWithEmailAndPassword, onAuthStateChanged  } from "firebase/auth"
// import { auth } from "../firebase"
// import { useState, useEffect } from "react"
// import { Link, useNavigate } from "react-router-dom"   

// type FormData = {
//   email: string
//   password: string
// }

// export default function LoginForm() {
//   const { register, handleSubmit } = useForm<FormData>()
//   const [message, setMessage] = useState("")
//   const navigate = useNavigate()   
//   // Redirect logged-in users to dashboard
//   useEffect(() => {
//     const unsub = onAuthStateChanged(auth, (user) => {
//       if (user) navigate("/dashboard")
//     })
//     return () => unsub()
//   }, [navigate])
  
//   const onSubmit = async (data: FormData) => {
//     try {
//       await signInWithEmailAndPassword(auth, data.email, data.password)
//       setMessage("Login successful ✅")
//       navigate("/dashboard")
//     } catch (err: any) {
//       setMessage(err.message)
//     }
//   }

//   return (

//     <div className="flex items-center justify-center min-h-screen">
//       <form
//         onSubmit={handleSubmit(onSubmit)}
//         className="flex flex-col space-y-3 w-80 border p-6 rounded shadow"
//       >
//         <input
//           type="email"
//           placeholder="Email"
//           {...register("email", { required: true })}
//           className="border p-2 rounded"
//         />
//         <input
//           type="password"
//           placeholder="Password"
//           {...register("password", { required: true })}
//           className="border p-2 rounded"
//         />
//         <button
//           type="submit"
//           className="px-4 py-2 bg-blue-500 text-white rounded"
//         >
//           Login
//         </button>
//         {message && <p>{message}</p>}
//         <Link
//           to="/signup"
//           className="mt-2 text-blue-600 underline text-center"
//         >
//           Go to Sign Up
//         </Link>
//       </form>
//     </div>
//   )
// }

import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [userType, setUserType] = useState<"citizen" | "worker" | "admin">("citizen");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password);
      const user = userCredential.user;

      if (userType === "admin") {
        // ✅ Allow only the specific admin email
        if (user.email === "admin@shikayatseva.com") {
          navigate("/admin/complaints");
        } else {
          setError("Access denied. Only the admin can log in with this role.");
        }
      } else {
        // ✅ Normal user (citizen or worker)
        navigate("/dashboard");
      }
    } catch (err) {
      console.error(err);
      setError("❌ Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 px-4">
      <div
        className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 border border-blue-100 
        transition-transform duration-300 hover:shadow-2xl hover:scale-[1.02]"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <div className="mx-auto mb-3 w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold shadow-inner">
            🔒
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Welcome Back</h1>
          <p className="text-gray-500 text-sm">
            Sign in as a{" "}
            {userType === "citizen"
              ? "Citizen"
              : userType === "worker"
              ? "Worker"
              : "Admin"}
          </p>
        </div>

        {/* Toggle Buttons */}
        <div className="flex justify-center mb-6">
          {["citizen", "worker", "admin"].map((type, index) => (
            <button
              key={type}
              onClick={() => setUserType(type as "citizen" | "worker" | "admin")}
              className={`px-5 py-2 font-medium transition-all duration-300 border border-gray-200 ${
                index === 0
                  ? "rounded-l-full"
                  : index === 2
                  ? "rounded-r-full"
                  : ""
              } ${
                userType === type
                  ? type === "admin"
                    ? "bg-red-600 text-white shadow-md scale-105"
                    : "bg-blue-600 text-white shadow-md scale-105"
                  : "bg-gray-100 text-gray-700 hover:bg-gray-200"
              }`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {/* Form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder={`${userType.charAt(0).toUpperCase() + userType.slice(1)} Email`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full border border-gray-300 p-3 rounded-lg 
                focus:outline-none focus:ring-2 focus:ring-blue-400 
                transition placeholder-gray-400"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full border border-gray-300 p-3 rounded-lg 
                focus:outline-none focus:ring-2 focus:ring-blue-400 
                transition placeholder-gray-400"
            />
          </div>

          {error && (
            <p className="text-red-500 text-center text-sm font-medium">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2.5 rounded-lg font-semibold text-white 
              transition-all duration-300 ${
                loading
                  ? "bg-blue-400 cursor-not-allowed"
                  : userType === "admin"
                  ? "bg-red-600 hover:bg-red-700 hover:shadow-lg"
                  : "bg-blue-600 hover:bg-blue-700 hover:shadow-lg"
              }`}
          >
            {loading
              ? "Logging in..."
              : `Login as ${userType.charAt(0).toUpperCase() + userType.slice(1)}`}
          </button>
        </form>

        {/* Footer: Only show Sign Up for Citizen/Worker */}
        {userType !== "admin" && (
          <div className="text-center mt-6">
            <a
              href="/signup"
              className="text-blue-600 text-sm font-medium hover:underline hover:text-blue-800 transition-colors"
            >
              Don’t have an account? Sign up
            </a>
          </div>
        )}
      </div>
    </div>
  );
}
