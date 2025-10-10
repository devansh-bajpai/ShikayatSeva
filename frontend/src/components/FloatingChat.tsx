// import { useEffect, useState } from "react"
// import { collection, query, where, onSnapshot } from "firebase/firestore"
// import { db } from "../firebase"
// import { useAuth } from "../context/AuthContext"
// import ChatModal from "./chat/ChatModal" // create ChatModal (see below)

// export default function FloatingChat() {
//   const { user, loading } = useAuth()
//   const [open, setOpen] = useState(false)
//   const [selectedId, setSelectedId] = useState<string | null>(null)
//   const [selectedTitle, setSelectedTitle] = useState("")
//   const [myComplaints, setMyComplaints] = useState<any[]>([])

//   useEffect(() => {
//     if (loading || !user) return
//     const q = query(collection(db, "complaints"), where("userId", "==", user.uid))
//     const unsub = onSnapshot(q, (snap) => {
//       setMyComplaints(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })))
//     })
//     return () => unsub()
//   }, [user, loading])

//   return (
//     <>
//       <div className="fixed bottom-6 right-6 z-50">
//         <button onClick={()=>setOpen(true)} className="bg-blue-600 text-white px-4 py-3 rounded-full shadow-lg">
//           Chat
//         </button>
//       </div>

//       <ChatModal
//         isOpen={open}
//         onClose={() => setOpen(false)}
//         complaintId={selectedId || (myComplaints[0]?.id ?? "")}
//         title={selectedTitle || (myComplaints[0]?.title ?? "My Complaint")}
//         complaints={myComplaints}
//         onSelect={(id, title) => { setSelectedId(id); setSelectedTitle(title) }}
//       />
//     </>
//   )
// }

import { useEffect, useState } from "react"
import { collection, query, where, onSnapshot } from "firebase/firestore"
import { db } from "../firebase"
import { useAuth } from "../context/AuthContext"
import ChatModal from "./chat/ChatModal"

export default function FloatingChat() {
  const { user, loading } = useAuth()
  const [open, setOpen] = useState(false)
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const [selectedTitle, setSelectedTitle] = useState("")
  const [myComplaints, setMyComplaints] = useState<any[]>([])

  useEffect(() => {
    if (loading || !user) return
    const q = query(collection(db, "complaints"), where("userId", "==", user.uid))
    const unsub = onSnapshot(q, (snap) => {
      const data = snap.docs.map(d => ({ id: d.id, ...(d.data() as any) }))
      // ✅ only include complaints that have an assigned worker
      const assignedOnly = data.filter(c => !!c.assignedWorkerEmail)
      setMyComplaints(assignedOnly)
    })
    return () => unsub()
  }, [user, loading])

  const hasAssignedComplaints = myComplaints.length > 0

  return (
    <>
      {/* ✅ disable chat button if no assigned worker */}
      <div className="fixed bottom-6 right-6 z-50">
        <button
          onClick={() => hasAssignedComplaints && setOpen(true)}
          disabled={!hasAssignedComplaints}
          className={`px-4 py-3 rounded-full shadow-lg ${
            hasAssignedComplaints
              ? "bg-blue-600 text-white hover:bg-blue-700"
              : "bg-gray-400 text-gray-100 cursor-not-allowed"
          }`}
        >
          Chat
        </button>
        {!hasAssignedComplaints && (
          <p className="text-xs text-gray-600 mt-1 text-right pr-1">
            Chat available after worker assignment
          </p>
        )}
      </div>

      <ChatModal
        isOpen={open}
        onClose={() => setOpen(false)}
        complaintId={selectedId || (myComplaints[0]?.id ?? "")}
        title={selectedTitle || (myComplaints[0]?.title ?? "My Complaint")}
        complaints={myComplaints}
        onSelect={(id, title) => {
          setSelectedId(id)
          setSelectedTitle(title)
        }}
      />
    </>
  )
}
