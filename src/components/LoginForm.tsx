import { useForm } from "react-hook-form"
import { signInWithEmailAndPassword } from "firebase/auth"
import { auth } from "../firebase"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"   // ✅ CHANGE (added useNavigate)

type FormData = {
  email: string
  password: string
}

export default function LoginForm() {
  const { register, handleSubmit } = useForm<FormData>()
  const [message, setMessage] = useState("")
  const navigate = useNavigate()   // ✅ CHANGE (initialize navigate)

  const onSubmit = async (data: FormData) => {
    try {
      await signInWithEmailAndPassword(auth, data.email, data.password)
      setMessage("Login successful ✅")
      navigate("/")   // ✅ CHANGE (redirect to home after login)
    } catch (err: any) {
      setMessage(err.message)
    }
  }

  return (
    // ✅ CHANGE (wrapper div to center the form)
    <div className="flex items-center justify-center min-h-screen">
      <form
        onSubmit={handleSubmit(onSubmit)}
        className="flex flex-col space-y-3 w-80 border p-6 rounded shadow"
      >
        <input
          type="email"
          placeholder="Email"
          {...register("email", { required: true })}
          className="border p-2 rounded"
        />
        <input
          type="password"
          placeholder="Password"
          {...register("password", { required: true })}
          className="border p-2 rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-blue-500 text-white rounded"
        >
          Login
        </button>
        {message && <p>{message}</p>}
        <Link
          to="/signup"
          className="mt-2 text-blue-600 underline text-center"
        >
          Go to Sign Up
        </Link>
      </form>
    </div>
  )
}
