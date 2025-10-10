

// import MessagesPanel from "../MessagePanel"

// interface Complaint {
//   id: string
//   title?: string
// }

// interface ChatModalProps {
//   complaintId: string
//   title: string
//   isOpen: boolean
//   onClose: () => void
//   complaints: Complaint[]
//   onSelect: (id: string, title: string) => void
// }

// export default function ChatModal({
//   complaintId,
//   title,
//   isOpen,
//   onClose,
//   complaints,
//   onSelect,
// }: ChatModalProps) {
//   if (!isOpen) return null

//   return (
//     <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
//       <div className="bg-white rounded-2xl shadow-xl w-[90%] max-w-lg p-5 flex flex-col relative">
//         {/* Close button */}
//         <button
//           onClick={onClose}
//           className="absolute top-3 right-3 text-gray-500 hover:text-gray-700 text-xl font-bold"
//         >
//           ×
//         </button>

//         {/* Header */}
//         <h2 className="text-xl font-semibold mb-4 text-center text-gray-800">
//           Chat — {title}
//         </h2>

//         {/* Complaint selector (dropdown if multiple complaints exist) */}
//         {complaints.length > 1 && (
//           <div className="mb-4">
//             <label className="text-sm font-medium text-gray-600 block mb-1">
//               Select Complaint
//             </label>
//             <select
//               className="w-full border rounded-md p-2 text-gray-700"
//               value={complaintId}
//               onChange={(e) => {
//                 const selected = complaints.find((c) => c.id === e.target.value)
//                 if (selected) onSelect(selected.id, selected.title || "My Complaint")
//               }}
//             >
//               {complaints.map((c) => (
//                 <option key={c.id} value={c.id}>
//                   {c.title || "Untitled Complaint"}
//                 </option>
//               ))}
//             </select>
//           </div>
//         )}

//         {/* Chat Panel */}
//         <div className="flex-1 overflow-y-auto">
//           <MessagesPanel complaintId={complaintId} chatType="citizen-worker" />
//         </div>
//       </div>
//     </div>
//   )
// }

import MessagesPanel from "../MessagePanel"

export default function ChatModal({
  isOpen,
  onClose,
  complaintId,
  title,
  complaints,
  onSelect,
}: {
  isOpen: boolean
  onClose: () => void
  complaintId: string
  title: string
  complaints: any[]
  onSelect: (id: string, title: string) => void
}) {
  if (!isOpen) return null

  const selectedComplaint = complaints.find(c => c.id === complaintId)

  const hasWorker = !!selectedComplaint?.assignedWorkerId

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-end bg-black/40">
      <div className="bg-white w-full md:w-96 rounded-tl-lg rounded-l-lg shadow-xl p-4 m-4 flex flex-col">
        <div className="flex justify-between items-center mb-3">
          <h3 className="font-semibold">Chat</h3>
          <button onClick={onClose} className="text-gray-600">
            Close
          </button>
        </div>

        <div className="mb-3">
          <select
            onChange={(e) => {
              const id = e.target.value
              const item = complaints.find((c) => c.id === id)
              onSelect(id, item?.title || "")
            }}
            value={complaintId}
            className="w-full border rounded px-2 py-1"
          >
            {complaints.map((c) => (
              <option key={c.id} value={c.id}>
                {c.title || c.id}
              </option>
            ))}
          </select>
        </div>

        {/* ✅ New condition */}
        {!hasWorker ? (
          <div className="p-4 text-center text-gray-600 border rounded bg-gray-50">
            No worker assigned yet. Chat will be available once a worker is assigned.
          </div>
        ) : (
          <MessagesPanel complaintId={complaintId} chatType="citizen-worker" />
        )}
      </div>
    </div>
  )
}
