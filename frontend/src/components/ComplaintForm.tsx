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
    <form onSubmit={handleSubmit} className="max-w-lg mx-auto mt-10 p-6 bg-gray-100 rounded-lg shadow-md">
      <h2 className="text-2xl mb-4 font-bold">Submit Complaint</h2>
      <input 
        value={title} 
        onChange={e => setTitle(e.target.value)} 
        placeholder="Title" 
        className="w-full mb-3 p-2 border rounded"
      />
      <textarea 
        value={description} 
        onChange={e => setDescription(e.target.value)} 
        placeholder="Describe your issue" 
        className="w-full mb-3 p-2 border rounded"
      />
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Submit</button>
    </form>
  )
}
