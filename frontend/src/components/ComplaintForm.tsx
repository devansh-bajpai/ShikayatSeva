import { useState } from "react"
import { db } from "../firebase"
import { addDoc, collection, serverTimestamp } from "firebase/firestore"

export default function ComplaintForm() {
  const [title, setTitle] = useState("")
  const [description, setDescription] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!title.trim() || !description.trim()) {
      alert("Please fill in all fields")
      return
    }
    
    try {
      setLoading(true)
      await addDoc(collection(db, "complaints"), {
        title,
        description,
        createdAt: serverTimestamp()
      })
      setTitle("")
      setDescription("")
      alert("Complaint submitted successfully")
    } catch (error) {
      console.error("Error submitting complaint: ", error)
      alert("Failed to submit complaint. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="max-w-xl mx-auto mt-10 px-4">
      <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-lg border border-gray-100 p-8 transition-all duration-300 hover:shadow-xl">
        <div className="border-b border-gray-100 pb-4 mb-6">
          <h2 className="text-2xl font-bold text-gray-800 tracking-tight">Submit a Complaint</h2>
          <p className="text-sm text-gray-500 mt-1">Please provide details about your issue so we can help resolve it.</p>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Title</label>
            <input 
              value={title} 
              onChange={e => setTitle(e.target.value)} 
              placeholder="Brief summary of the issue" 
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all"
              disabled={loading}
            />
          </div>
          
          <div>
            <label className="block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-2">Description</label>
            <textarea 
              value={description} 
              onChange={e => setDescription(e.target.value)} 
              placeholder="Describe your issue in detail..." 
              rows={4}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-600 transition-all resize-none"
              disabled={loading}
            />
          </div>
        </div>

        <div className="mt-6">
          <button 
            type="submit" 
            disabled={loading}
            className="w-full bg-blue-600 hover:bg-blue-700 active:bg-blue-800 text-white font-medium px-6 py-3 rounded-lg shadow-sm hover:shadow transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
          >
            {loading ? (
              <span className="inline-flex items-center">
                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                Submitting...
              </span>
            ) : "Submit Complaint"}
          </button>
        </div>
      </form>
    </div>
  )
}
