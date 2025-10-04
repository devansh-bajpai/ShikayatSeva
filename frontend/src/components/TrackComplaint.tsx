import { useState } from "react"

type Complaint = {
  id: string
  subject: string
  status: string
  updates: string[]
}

const mockComplaints: Complaint[] = [
  {
    id: "123456",
    subject: "Street Light Issue",
    status: "In Progress",
    updates: ["Complaint submitted", "Forwarded to Municipal Dept", "Work in progress"],
  },
]

export default function TrackComplaint() {
  const [trackingId, setTrackingId] = useState("")
  const [complaint, setComplaint] = useState<Complaint | null>(null)

  const handleSearch = () => {
    const found = mockComplaints.find((c) => c.id === trackingId)
    setComplaint(found || null)
  }

  return (
    <div className="max-w-2xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Track Complaint</h2>
      <input
        type="text"
        placeholder="Enter Complaint ID"
        value={trackingId}
        onChange={(e) => setTrackingId(e.target.value)}
        className="w-full p-2 border rounded mb-4"
      />
      <button
        onClick={handleSearch}
        className="px-4 py-2 bg-blue-600 text-white rounded-lg"
      >
        Search
      </button>

      {complaint ? (
        <div className="mt-6 p-4 border rounded bg-gray-50">
          <h3 className="text-xl font-semibold">{complaint.subject}</h3>
          <p>Status: <span className="font-bold">{complaint.status}</span></p>
          <ul className="mt-2 list-disc pl-5 text-gray-600">
            {complaint.updates.map((u, i) => <li key={i}>{u}</li>)}
          </ul>
        </div>
      ) : trackingId ? (
        <p className="mt-4 text-red-500">No complaint found with this ID.</p>
      ) : null}
    </div>
  )
}
