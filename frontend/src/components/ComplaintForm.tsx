import { useState } from "react"
import { db } from "../firebase"
import { addDoc, collection, serverTimestamp } from "firebase/firestore"

export default function ComplaintForm() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    await addDoc(collection(db, "complaints"), {
      title,
      description,
      createdAt: serverTimestamp()
    })
    setTitle("")
    setDescription("")
    alert("Complaint submitted successfully")
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto mt-10 p-8 bg-amber-50 border border-amber-200 rounded-xl shadow-lg">
      <h2 className="text-3xl mb-6 font-extrabold text-amber-900 tracking-tight">Submit Complaint</h2>
      <div className="mb-4">
        <label className="block text-sm font-semibold text-amber-800 mb-1">Title</label>
        <input 
          value={title} 
          onChange={e => setTitle(e.target.value)} 
          placeholder="Brief title of the issue" 
          className="w-full p-3 bg-white border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-800"
        />
      </div>
      <div className="mb-6">
        <label className="block text-sm font-semibold text-amber-800 mb-1">Description</label>
        <textarea 
          value={description} 
          onChange={e => setDescription(e.target.value)} 
          placeholder="Describe your issue in detail" 
          rows={4}
          className="w-full p-3 bg-white border border-amber-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-amber-500 focus:border-transparent text-gray-800"
        />
      </div>
      <button type="submit" className="w-full bg-amber-500 hover:bg-amber-600 text-amber-950 font-bold px-6 py-3 rounded-lg shadow transition duration-200 ease-in-out transform hover:-translate-y-0.5">Submit Complaint</button>
    </form>
  )
}
