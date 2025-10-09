import { useForm } from "react-hook-form";
import { createUserWithEmailAndPassword, onAuthStateChanged } from "firebase/auth";
import { auth, db } from "../firebase";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { serverTimestamp, setDoc, doc } from "firebase/firestore";
type FormData = {
  email: string;
  password: string;
  confirmPassword: string;
};

export default function WorkerSignup() {
  const { register, handleSubmit } = useForm<FormData>();
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (user) => {
      if (user) navigate("/worker/dashboard"); // redirect if already logged in
    });
    return () => unsub();
  }, [navigate]);

  const onSubmit = async (data: FormData) => {
    if (data.password !== data.confirmPassword) {
      setMessage("❌ Passwords do not match!");
      return;
    }
    setLoading(true);
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, data.email, data.password);
      const user = userCredential.user;
      await setDoc(doc(db, "workers", user.uid), {
        email: data.email,
        role: "worker",
        createdAt: serverTimestamp(),
      });

      setMessage("🎉 Worker account created successfully!");
      navigate("/worker/dashboard");
    } catch (err: any) {
      console.error(err);
      setMessage(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-50 via-white to-gray-100 px-4">
      <div
        className="w-full max-w-md bg-white shadow-lg rounded-2xl p-8 border border-gray-200 
        transition-transform duration-300 hover:shadow-2xl hover:scale-[1.02]"
      >
        {/* Header */}
        <div className="text-center mb-6">
          <div className="mx-auto mb-3 w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center text-3xl font-bold shadow-inner">
            🛠️
          </div>
          <h1 className="text-2xl font-bold text-gray-800">Worker Sign Up</h1>
          <p className="text-gray-500 text-sm">Create your worker account</p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">
              Email
            </label>
            <input
              type="email"
              placeholder="Worker Email"
              {...register("email", { required: true })}
              className="w-full border border-gray-300 p-3 rounded-lg 
                focus:outline-none focus:ring-2 focus:ring-green-400 
                transition placeholder-gray-400"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="Password"
              {...register("password", { required: true })}
              className="w-full border border-gray-300 p-3 rounded-lg 
                focus:outline-none focus:ring-2 focus:ring-green-400 
                transition placeholder-gray-400"
            />
          </div>

          <div>
            <label className="block text-gray-700 text-sm font-semibold mb-1">
              Confirm Password
            </label>
            <input
              type="password"
              placeholder="Confirm Password"
              {...register("confirmPassword", { required: true })}
              className="w-full border border-gray-300 p-3 rounded-lg 
                focus:outline-none focus:ring-2 focus:ring-green-400 
                transition placeholder-gray-400"
            />
          </div>

          {message && (
            <p className="text-center text-sm font-medium text-red-500">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className={`w-full py-2.5 rounded-lg font-semibold text-white transition-all duration-300 ${
              loading
                ? "bg-green-400 cursor-not-allowed"
                : "bg-green-600 hover:bg-green-700 hover:shadow-lg"
            }`}
          >
            {loading ? "Signing up..." : "Sign Up as Worker"}
          </button>
        </form>

        {/* Footer */}
        <div className="text-center mt-6">
          <Link
            to="/auth"
            className="text-blue-600 text-sm font-medium hover:underline hover:text-blue-800 transition-colors"
          >
            Already have an account? Login
          </Link>
        </div>
      </div>
    </div>
  );
}
