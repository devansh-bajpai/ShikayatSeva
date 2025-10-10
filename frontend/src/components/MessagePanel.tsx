// import { useState, useEffect, useRef } from "react"
// import { db } from "../firebase"
// import {
//   collection,
//   addDoc,
//   onSnapshot,
//   query,
//   orderBy,
//   serverTimestamp,
// } from "firebase/firestore"
// import { useAuth } from "../context/AuthContext"

// type ChatType = "citizen-worker" | "admin"

// interface Message {
//   id: string
//   text: string
//   senderId: string
//   senderName: string
//   createdAt: any
// }

// interface MessagesPanelProps {
//   complaintId: string
//   chatType: ChatType
// }

// export default function MessagesPanel({ complaintId, chatType }: MessagesPanelProps) {
//   const [messages, setMessages] = useState<Message[]>([])
//   const [input, setInput] = useState("")
//   const { user } = useAuth()
//   const endRef = useRef<HTMLDivElement | null>(null)

//   // 🟢 Listen to Firestore messages
//   useEffect(() => {
//     if (!complaintId || !chatType) return

//     const basePath =
//       chatType === "citizen-worker"
//         ? collection(db, "complaints", complaintId, "messages")
//         : collection(db, "adminChats", complaintId, "messages")

//     const q = query(basePath, orderBy("createdAt"))
//     const unsubscribe = onSnapshot(q, (snapshot) => {
//       const fetched = snapshot.docs.map(
//         (doc) => ({ id: doc.id, ...doc.data() } as Message)
//       )
//       setMessages(fetched)
//     })

//     return () => unsubscribe()
//   }, [complaintId, chatType])

//   // 🟣 Auto-scroll to bottom
//   useEffect(() => {
//     endRef.current?.scrollIntoView({ behavior: "smooth" })
//   }, [messages])

//   // 🟠 Send message
//   const sendMessage = async () => {
//     if (!input.trim() || !user) return

//     const basePath =
//       chatType === "citizen-worker"
//         ? collection(db, "complaints", complaintId, "messages")
//         : collection(db, "adminChats", complaintId, "messages")

//     await addDoc(basePath, {
//       text: input.trim(),
//       senderId: user.uid,
//       senderName: user.email,
//       createdAt: serverTimestamp(),
//       chatType,
//     })

//     setInput("")
//   }

//   return (
//     <div className="flex flex-col h-[450px] border rounded-xl shadow-sm bg-white overflow-hidden">
//       {/* Messages area */}
//       <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
//         {messages.length === 0 && (
//           <p className="text-center text-gray-500 text-sm mt-10">
//             💬 No messages yet. Start the conversation!
//           </p>
//         )}

//         {messages.map((msg) => {
//           const isOwn = msg.senderId === user?.uid
//           const time = msg.createdAt?.toDate
//             ? new Date(msg.createdAt.toDate()).toLocaleTimeString([], {
//                 hour: "2-digit",
//                 minute: "2-digit",
//               })
//             : ""

//           return (
//             <div
//               key={msg.id}
//               className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
//             >
//               <div
//                 className={`p-3 rounded-2xl max-w-[75%] ${
//                   isOwn
//                     ? "bg-blue-600 text-white rounded-br-none"
//                     : "bg-gray-200 text-gray-800 rounded-bl-none"
//                 }`}
//               >
//                 <p className="text-xs font-semibold opacity-80 mb-1">
//                   {isOwn ? "You" : msg.senderName}
//                 </p>
//                 <p className="text-sm">{msg.text}</p>
//                 <p className="text-[10px] opacity-70 mt-1 text-right">{time}</p>
//               </div>
//             </div>
//           )
//         })}
//         <div ref={endRef} />
//       </div>

//       {/* Input box */}
//       <div className="p-3 border-t bg-white flex gap-2">
//         <input
//           className="flex-1 border border-gray-300 rounded-lg px-3 py-2 
//             focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//           placeholder="Type a message..."
//           value={input}
//           onChange={(e) => setInput(e.target.value)}
//           onKeyDown={(e) => e.key === "Enter" && sendMessage()}
//         />
//         <button
//           onClick={sendMessage}
//           className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//         >
//           Send
//         </button>
//       </div>
//     </div>
//   )
// }

import { useState, useEffect, useRef } from "react"
import { db } from "../firebase"
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
  serverTimestamp,
} from "firebase/firestore"
import { useAuth } from "../context/AuthContext"

type ChatType = "citizen-worker" | "admin"

interface Message {
  id: string
  text: string
  senderId: string
  senderName: string
  createdAt: any
}

interface MessagesPanelProps {
  complaintId: string
  chatType?: ChatType
}

export default function MessagesPanel({
  complaintId,
  chatType = "citizen-worker",
}: MessagesPanelProps) {
  const [messages, setMessages] = useState<Message[]>([])
  const [input, setInput] = useState("")
  const { user } = useAuth()
  const endRef = useRef<HTMLDivElement | null>(null)

  // 🔹 Listen for messages in Firestore (real-time)
  useEffect(() => {
    if (!complaintId) return

    const baseCollection =
      chatType === "citizen-worker"
        ? collection(db, "complaints", complaintId, "messages")
        : collection(db, "adminChats", complaintId, "messages")

    const q = query(baseCollection, orderBy("createdAt"))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const msgs = snapshot.docs.map(
        (doc) => ({ id: doc.id, ...(doc.data() as any) } as Message)
      )
      setMessages(msgs)
    })

    return () => unsubscribe()
  }, [complaintId, chatType])

  // 🔹 Auto-scroll when new messages arrive
  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" })
  }, [messages])

  // 🔹 Send new message
  const sendMessage = async () => {
    if (!input.trim() || !user) return

    const baseCollection =
      chatType === "citizen-worker"
        ? collection(db, "complaints", complaintId, "messages")
        : collection(db, "adminChats", complaintId, "messages")

    await addDoc(baseCollection, {
      text: input.trim(),
      senderId: user.uid,
      senderName: user.email || "Unknown",
      createdAt: serverTimestamp(),
      chatType,
    })

    setInput("")
  }

  return (
    <div className="flex flex-col h-[450px] border rounded-xl bg-white overflow-hidden shadow-sm">
      {/* 🔸 Messages Area */}
      <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-gray-50">
        {messages.length === 0 && (
          <p className="text-center text-gray-500 text-sm mt-10">
            💬 No messages yet. Start the conversation!
          </p>
        )}

        {messages.map((msg) => {
          const isOwn = msg.senderId === user?.uid
          const time = msg.createdAt?.toDate
            ? new Date(msg.createdAt.toDate()).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit",
              })
            : ""

          return (
            <div
              key={msg.id}
              className={`flex ${isOwn ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`p-3 rounded-2xl max-w-[75%] ${
                  isOwn
                    ? "bg-blue-600 text-white rounded-br-none"
                    : "bg-gray-200 text-gray-800 rounded-bl-none"
                }`}
              >
                <p className="text-xs font-semibold opacity-80 mb-1">
                  {isOwn ? "You" : msg.senderName}
                </p>
                <p className="text-sm">{msg.text}</p>
                <p className="text-[10px] opacity-70 mt-1 text-right">{time}</p>
              </div>
            </div>
          )
        })}
        <div ref={endRef} />
      </div>

      {/* 🔸 Input Area */}
      <div className="p-3 border-t bg-white flex gap-2">
        <input
          type="text"
          placeholder="Type a message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          className="flex-1 border border-gray-300 rounded-lg px-3 py-2 
            focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
        />
        <button
          onClick={sendMessage}
          className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
        >
          Send
        </button>
      </div>
    </div>
  )
}
