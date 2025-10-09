import { useEffect, useState } from "react"
import { db } from "../../firebase"
import { collection, onSnapshot, updateDoc, doc, Timestamp } from "firebase/firestore"
import { generateOtp } from "../../utils/generateOtp"

type Complaint = {
  id: string
  title?: string
  description?: string
  status?: string
  assignedWorkerEmail?: string
  deadline?: any
}

export default function AdminAssign() {
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [workers, setWorkers] = useState<string[]>([])
  const [assigning, setAssigning] = useState<string | null>(null)

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "complaints"), (snap) => {
      const arr = snap.docs.map((d) => ({ id: d.id, ...d.data() })) as Complaint[]
      setComplaints(arr)
    })
    return () => unsub()
  }, [])

  useEffect(() => {
    const unsub = onSnapshot(collection(db, "workers"), (snap) => {
      const arr = snap.docs.map((d) => (d.data() as any).email) as string[]
      setWorkers(arr)
    })
    return () => unsub()
  }, [])

  const assignWorker = async (complaintId: string, workerEmail: string, days?: number) => {
    setAssigning(complaintId)
    try {
      const otp = generateOtp()
      const deadlineDays = days ?? 3
      const deadline = Timestamp.fromDate(new Date(Date.now() + deadlineDays * 24 * 60 * 60 * 1000))
      await updateDoc(doc(db, "complaints", complaintId), {
        assignedWorkerEmail: workerEmail,
        deadline,
        otp,
        otpExpiresAt: Timestamp.fromDate(new Date(Date.now() + 24 * 60 * 60 * 1000)) // OTP valid 24h
      })
    } finally {
      setAssigning(null)
    }
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Assign Workers</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {complaints.map((c) => (
          <div key={c.id} className="p-4 bg-white rounded shadow">
            <h3 className="font-semibold">{c.title}</h3>
            <p className="text-sm text-gray-600">{c.description}</p>
            <p className="mt-2 text-sm">Status: {c.status ?? "Pending"}</p>
            <div className="mt-3 flex items-center space-x-2">
              <select id={`worker-${c.id}`} className="border p-1 rounded">
                <option value="">Select worker</option>
                {workers.map((w) => <option key={w} value={w}>{w}</option>)}
              </select>
              <button
                onClick={() => {
                  const sel = (document.getElementById(`worker-${c.id}`) as HTMLSelectElement).value
                  if (!sel) return alert("Select a worker")
                  assignWorker(c.id, sel, 3)
                }}
                disabled={assigning === c.id}
                className="px-3 py-1 bg-blue-600 text-white rounded"
              >
                {assigning === c.id ? "Assigning..." : "Assign (3 days)"}
              </button>
            </div>
            <p className="mt-2 text-xs text-gray-500">Default deadline: 3 days</p>
          </div>
        ))}
      </div>
    </div>
  )
}
