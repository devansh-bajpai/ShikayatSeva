import { useForm } from "react-hook-form"
import { createUserWithEmailAndPassword } from "firebase/auth"
import { auth } from "../firebase"
import { useState } from "react"
import { Link, useNavigate } from "react-router-dom"   // ✅ CHANGE (added useNavigate)

type FormData = {
  email: string
  password: string
  confirmPassword: string
}

export default function SignupForm() {
  const { register, handleSubmit } = useForm<FormData>()
  const [message, setMessage] = useState("")
  const navigate = useNavigate()   // ✅ CHANGE (initialize navigate)

  const onSubmit = async (data: FormData) => {
    if (data.password !== data.confirmPassword) {
      setMessage("Passwords do not match!")
      return
    }
    try {
      await createUserWithEmailAndPassword(auth, data.email, data.password)
      setMessage("Signup successful 🎉")
      navigate("/")   // ✅ CHANGE (redirect to home after signup)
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
        <input
          type="password"
          placeholder="Confirm Password"
          {...register("confirmPassword", { required: true })}
          className="border p-2 rounded"
        />
        <button
          type="submit"
          className="px-4 py-2 bg-green-500 text-white rounded"
        >
          Sign Up
        </button>
        {message && <p>{message}</p>}
        <Link
          to="/auth"
          className="mt-2 text-blue-600 underline text-center"
        >
          Go to Login
        </Link>
      </form>
    </div>
  )
}
