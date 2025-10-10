// import { useState } from "react";
// import { Link, useNavigate } from "react-router-dom";
// import { signInWithEmailAndPassword } from "firebase/auth";
// import { auth, db } from "../firebase";
// import { doc, getDoc } from "@firebase/firestore";

// export default function Login() {
//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [userType, setUserType] = useState<"citizen" | "worker" | "admin">("citizen");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const navigate = useNavigate();

//   // const handleLogin = async (e: React.FormEvent) => {
//   //   e.preventDefault();
//   //   setError("");
//   //   setLoading(true);

//   //   try {
//   //     const userCredential = await signInWithEmailAndPassword(auth, email, password);
//   //     const user = userCredential.user;

//   //     if (userType === "admin") {
//   //       // ✅ Allow only the specific admin email
//   //       if (user.email === "admin@shikayatseva.com") {
//   //         navigate("/admin/complaints");
//   //       } else {
//   //         setError("Access denied. Only the admin can log in with this role.");
//   //       }
//   //     } else {
//   //       // ✅ Normal user (citizen or worker)
//   //       navigate("/dashboard");
//   //     }
//   //   } catch (err) {
//   //     console.error(err);
//   //     setError("❌ Invalid credentials. Please try again.");
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };
//     const handleLogin = async () => {
//   const userCred = await signInWithEmailAndPassword(auth, email, password);
//   const user = userCred.user;
//   const userDoc = await getDoc(doc(db, "users", user.uid));
//   const role = userDoc.data()?.role;

//   if (role === "worker") navigate("/worker/dashboard");
//   else if (role === "admin") navigate("/admin/complaints");
//   else navigate("/dashboard");
// };

//   return (
//     <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 px-4">
//       <div
//         className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 border border-blue-100 
//         transition-transform duration-300 hover:shadow-2xl hover:scale-[1.02]"
//       >
//         {/* Header */}
//         <div className="text-center mb-6">
//           <div className="mx-auto mb-3 w-16 h-16 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center text-3xl font-bold shadow-inner">
//             🔒
//           </div>
//           <h1 className="text-2xl font-bold text-gray-800">Welcome Back</h1>
//           {/* Footer */}
//           <div className="text-center mt-6">
//             {userType === "worker" ? (
//               <Link to="/signup-worker"
//                 className="text-blue-600 text-sm font-medium hover:underline hover:text-blue-800 transition-colors"
//               >
//                 Don’t have an account? Sign up as Worker
//               </Link>
//             ) : userType === "citizen" ? (
//               <Link
//                 to="/signup"
//                 className="text-blue-600 text-sm font-medium hover:underline hover:text-blue-800 transition-colors"
//               >
//                 Don’t have an account? Sign up as Citizen
//               </Link>
//             ) : (
//               <p className="text-gray-500 text-sm italic">
//                 Admin accounts are managed internally.
//               </p>
//             )}
//           </div>

//         </div>

//         {/* Toggle Buttons */}
//         <div className="flex justify-center mb-6">
//           {["citizen", "worker", "admin"].map((type, index) => (
//             <button
//               key={type}
//               onClick={() => setUserType(type as "citizen" | "worker" | "admin")}
//               className={`px-5 py-2 font-medium transition-all duration-300 border border-gray-200 ${
//                 index === 0
//                   ? "rounded-l-full"
//                   : index === 2
//                   ? "rounded-r-full"
//                   : ""
//               } ${
//                 userType === type
//                   ? type === "admin"
//                     ? "bg-red-600 text-white shadow-md scale-105"
//                     : "bg-blue-600 text-white shadow-md scale-105"
//                   : "bg-gray-100 text-gray-700 hover:bg-gray-200"
//               }`}
//             >
//               {type.charAt(0).toUpperCase() + type.slice(1)}
//             </button>
//           ))}
//         </div>

//         {/* Form */}
//         <form onSubmit={handleLogin} className="space-y-4">
//           <div>
//             <label className="block text-gray-700 text-sm font-semibold mb-1">
//               Email
//             </label>
//             <input
//               type="email"
//               placeholder={`${userType.charAt(0).toUpperCase() + userType.slice(1)} Email`}
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full border border-gray-300 p-3 rounded-lg 
//                 focus:outline-none focus:ring-2 focus:ring-blue-400 
//                 transition placeholder-gray-400"
//             />
//           </div>

//           <div>
//             <label className="block text-gray-700 text-sm font-semibold mb-1">
//               Password
//             </label>
//             <input
//               type="password"
//               placeholder="Enter Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full border border-gray-300 p-3 rounded-lg 
//                 focus:outline-none focus:ring-2 focus:ring-blue-400 
//                 transition placeholder-gray-400"
//             />
//           </div>

//           {error && (
//             <p className="text-red-500 text-center text-sm font-medium">
//               {error}
//             </p>
//           )}

//           <button
//             type="submit"
//             disabled={loading}
//             className={`w-full py-2.5 rounded-lg font-semibold text-white 
//               transition-all duration-300 ${
//                 loading
//                   ? "bg-blue-400 cursor-not-allowed"
//                   : userType === "admin"
//                   ? "bg-red-600 hover:bg-red-700 hover:shadow-lg"
//                   : "bg-blue-600 hover:bg-blue-700 hover:shadow-lg"
//               }`}
//           >
//             {loading
//               ? "Logging in..."
//               : `Login as ${userType.charAt(0).toUpperCase() + userType.slice(1)}`}
//           </button>
//         </form>
    
//         {userType !== "admin" && (
//           <div className="text-center mt-6">
//             {/* Footer */}
//             <div className="text-center mt-6">
//               {userType === "worker" ? (
//                 <Link
//                   to="/signup-worker"
//                   className="text-blue-600 text-sm font-medium hover:underline hover:text-blue-800 transition-colors"
//                 >
//                   Don’t have an account? Sign up as Worker
//                 </Link>
//               ) : userType === "citizen" ? (
//                 <Link
//                   to="/signup"
//                   className="text-blue-600 text-sm font-medium hover:underline hover:text-blue-800 transition-colors"
//                 >
//                   Don’t have an account? Sign up as Citizen
//                 </Link>
//               ) : (
//                 <p className="text-gray-500 text-sm italic">
//                   Admin accounts are managed internally.
//                 </p>
//               )}
//             </div>

//           </div>
//         )}
//       </div>
//     </div>
//   );
// }


import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth, db } from "../firebase";
import { doc, getDoc } from "firebase/firestore";

export default function LoginForm() {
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
      const userCred = await signInWithEmailAndPassword(auth, email, password);
      const user = userCred.user;

      // 🧠 Fetch role (from "users" or "workers" collections)
      let userDoc = await getDoc(doc(db, "users", user.uid));
      if (!userDoc.exists()) {
        userDoc = await getDoc(doc(db, "workers", user.uid));
      }
      const role = userDoc.exists() ? userDoc.data()?.role : "citizen";
      console.log("✅ Logged in:", user.email, "role:", role);

      // 🔁 Redirect based on role / selection
      if (userType === "admin" || role === "admin") {
        if (user.email === "admin@shikayatseva.com") navigate("/admin/complaints");
        else setError("Access denied. Only the admin can log in with this role.");
      } else if (userType === "worker" || role === "worker") {
        navigate("/worker/dashboard");
      } else {
        navigate("/dashboard");
      }
    } catch (err: any) {
      console.error("❌ Login failed:", err.message);
      setError("Invalid credentials. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-blue-100 px-4">
      <div className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 border border-blue-100">
        <h1 className="text-2xl font-bold text-center mb-6">Login as {userType}</h1>

        {/* 🔘 Role toggle */}
        <div className="flex justify-center mb-6">
          {["citizen", "worker", "admin"].map((type) => (
            <button
              key={type}
              onClick={() => setUserType(type as any)}
              className={`px-5 py-2 font-medium transition-all duration-300 border 
                ${userType === type ? "bg-blue-600 text-white" : "bg-gray-100 text-gray-700"}`}
            >
              {type.charAt(0).toUpperCase() + type.slice(1)}
            </button>
          ))}
        </div>

        {/* 🧾 Login form */}
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">Email</label>
            <input
              type="email"
              placeholder={`${userType.charAt(0).toUpperCase() + userType.slice(1)} Email`}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">Password</label>
            <input
              type="password"
              placeholder="Enter Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            />
          </div>

          {error && <p className="text-red-500 text-center text-sm font-medium">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2.5 rounded-lg font-semibold text-white transition-all duration-300 ${
              loading
                ? "bg-blue-400 cursor-not-allowed"
                : userType === "admin"
                ? "bg-red-600 hover:bg-red-700"
                : "bg-blue-600 hover:bg-blue-700"
            }`}
          >
            {loading ? "Logging in..." : `Login as ${userType.charAt(0).toUpperCase() + userType.slice(1)}`}
          </button>
        </form>

        {/* 🔗 Signup Links */}
        {userType !== "admin" && (
          <div className="text-center mt-6">
            {userType === "worker" ? (
              <Link to="/signup-worker" className="text-blue-600 text-sm font-medium hover:underline">
                Don’t have an account? Sign up as Worker
              </Link>
            ) : (
              <Link to="/signup" className="text-blue-600 text-sm font-medium hover:underline">
                Don’t have an account? Sign up as Citizen
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
