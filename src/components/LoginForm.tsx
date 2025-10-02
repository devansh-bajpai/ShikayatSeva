import { useForm } from "react-hook-form";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

type FormData = {
  email: string;
  password: string;
};

export default function LoginForm() {
  const { register, handleSubmit } = useForm<FormData>();
  const navigate = useNavigate();

  const onSubmit = async (data: FormData) => {
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password);
      alert("Login successful ✅");
      navigate("/"); // redirect to home/dashboard
    } catch (err: any) {
      alert("Invalid email or password!");
    }
  };

  return (
    <div className="relative flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 to-cyan-400 overflow-hidden">
      <ul className="circles absolute w-full h-full top-0 left-0 z-0 overflow-hidden">
        {Array.from({ length: 25 }).map((_, i) => {
          const size = Math.floor(Math.random() * 130) + 20;
          const left = i * 4 + Math.random() * 4;
          const delay = Math.random() * 20;
          const duration = Math.random() * 30 + 15;
          const style = {
            width: `${size}px`,
            height: `${size}px`,
            left: `${left}%`,
            animationDelay: `${delay}s`,
            animationDuration: `${duration}s`,
          };
          return (
            <li
              key={i}
              style={style}
              className="absolute bottom-[-150px] bg-white/20 rounded-full animate-fall"
            ></li>
          );
        })}
      </ul>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="login-card relative z-10 flex flex-col space-y-3 w-80 p-10 bg-white rounded-2xl shadow-lg"
      >
        <h2 className="text-2xl font-bold text-blue-900 mb-5 text-center">
          Shikayat Seva - Login
        </h2>

        <input
          type="email"
          placeholder="Enter your Email ID"
          {...register("email", { required: true })}
          className="border p-2 rounded outline-none focus:border-blue-900 focus:shadow focus:shadow-blue-300"
        />
        <input
          type="password"
          placeholder="Enter your Password"
          {...register("password", { required: true })}
          className="border p-2 rounded outline-none focus:border-blue-900 focus:shadow focus:shadow-blue-300"
        />

        <button
          type="submit"
          className="bg-gradient-to-r from-blue-900 to-cyan-400 text-white font-bold py-2 rounded transition transform hover:scale-105 hover:from-blue-800 hover:to-cyan-300"
        >
          Login
        </button>

        <div className="links mt-3 text-center text-sm">
          <Link to="#" className="text-blue-900 hover:text-cyan-400 block">
            Forgot Password?
          </Link>
          <Link to="/signup" className="text-blue-900 hover:text-cyan-400 block">
            Don’t have an account? Sign Up
          </Link>
        </div>
      </form>

      <style>{`
        @keyframes animate-fall {
          0% { transform: translateY(0) rotate(0deg); opacity:1; }
          100% { transform: translateY(-1200px) rotate(720deg); opacity:0; }
        }
        .animate-fall {
          animation-name: animate-fall;
          animation-timing-function: linear;
          animation-iteration-count: infinite;
        }
      `}</style>
    </div>
  );
}
