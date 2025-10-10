import { useEffect, useState } from "react"
import { db } from "../../firebase"
import { collection, query, where, onSnapshot, addDoc } from "firebase/firestore"
import { useAuth } from "../../context/AuthContext"

type Complaint = {
  id: string
  title?: string
  description?: string
  status?: string
  otp?: string
  assignedWorkerEmail?: string
}

export default function MyComplaints() {
  const { user, loading } = useAuth()
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [chatMessage, setChatMessage] = useState<{ [id: string]: string }>({})
  const [showOtpHint, setShowOtpHint] = useState<{ [id: string]: boolean }>({})

  useEffect(() => {
    if (loading || !user) return
    const q = query(collection(db, "complaints"), where("userId", "==", user.uid))
    const unsub = onSnapshot(q, (snap) => {
      setComplaints(snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Complaint[])
    })
    return () => unsub()
  }, [user, loading])

  const sendOtpViaChat = async (complaintId: string) => {
    const c = complaints.find((x) => x.id === complaintId)
    if (!c) return
    if (!c.otp) {
      alert("No OTP set for this complaint yet")
      return
    }
    await addDoc(collection(db, `complaints/${complaintId}/messages`), {
      from: "citizen",
      text: `OTP: ${c.otp}`,
      createdAt: new Date()
    })
    setShowOtpHint((p) => ({ ...p, [complaintId]: true }))
    setTimeout(() => setShowOtpHint((p) => ({ ...p, [complaintId]: false })), 3000)
  }

  const sendCustomMessage = async (complaintId: string) => {
    const text = chatMessage[complaintId]
    if (!text) return
    await addDoc(collection(db, `complaints/${complaintId}/messages`), {
      from: "citizen",
      text,
      createdAt: new Date()
    })
    setChatMessage((p) => ({ ...p, [complaintId]: "" }))
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">My Complaints</h2>
      <div className="grid gap-4">
        {complaints.map((c) => (
          <div key={c.id} className="p-4 bg-white rounded shadow">
            <h3 className="font-semibold">{c.title}</h3>
            <p className="text-sm text-gray-600">{c.description}</p>
            <p className="mt-1 text-sm">Status: {c.status}</p>
            {c.status === "In Progress" && c.otp && (
              <div className="mt-3">
                <p className="text-sm">Issue might be resolved — share OTP with worker to confirm</p>
                <div className="flex items-center mt-2 space-x-2">
                  <button onClick={() => sendOtpViaChat(c.id)} className="px-3 py-1 bg-blue-600 text-white rounded">Send OTP via Chat</button>
                  <span className="text-sm text-gray-500">{showOtpHint[c.id] ? "OTP sent" : ""}</span>
                </div>
              </div>
            )}

            <div className="mt-3">
              <input
                placeholder="Message to worker"
                value={chatMessage[c.id] ?? ""}
                onChange={(e) => setChatMessage((p) => ({ ...p, [c.id]: e.target.value }))}
                className="border p-1 rounded mr-2"
              />
              <button onClick={() => sendCustomMessage(c.id)} className="px-3 py-1 bg-gray-700 text-white rounded">Send</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
