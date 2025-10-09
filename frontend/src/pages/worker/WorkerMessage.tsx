// import { useState } from "react";

// export default function WorkerMessage() {
//   const [messages, setMessages] = useState([
//     { id: 1, from: "Admin", text: "Please check complaint #1021.", time: "10:24 AM" },
//     { id: 2, from: "Citizen", text: "Thank you for resolving my issue!", time: "09:50 AM" },
//   ]);
//   const [newMessage, setNewMessage] = useState("");

//   const handleSend = (e: React.FormEvent) => {
//     e.preventDefault();
//     if (!newMessage.trim()) return;

//     const message = {
//       id: Date.now(),
//       from: "You",
//       text: newMessage,
//       time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
//     };

//     setMessages((prev) => [...prev, message]);
//     setNewMessage("");
//   };

//   return (
//     <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-blue-50 via-white to-blue-100 p-4">
//       <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg border border-blue-100 p-6 flex flex-col h-[80vh]">
//         {/* Header */}
//         <div className="text-center mb-4">
//           <h1 className="text-2xl font-bold text-gray-800">Worker Messages 💬</h1>
//           <p className="text-sm text-gray-500">Communicate with admin or citizens</p>
//         </div>

//         {/* Messages area */}
//         <div className="flex-1 overflow-y-auto border rounded-lg p-3 mb-4 bg-gray-50 space-y-3">
//           {messages.map((msg) => (
//             <div
//               key={msg.id}
//               className={`flex ${
//                 msg.from === "You" ? "justify-end" : "justify-start"
//               }`}
//             >
//               <div
//                 className={`p-3 rounded-2xl max-w-[75%] shadow-sm ${
//                   msg.from === "You"
//                     ? "bg-blue-600 text-white"
//                     : "bg-gray-200 text-gray-800"
//                 }`}
//               >
//                 <p className="text-sm font-medium">{msg.from}</p>
//                 <p className="text-sm">{msg.text}</p>
//                 <p className="text-xs opacity-80 mt-1 text-right">{msg.time}</p>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Input field */}
//         <form onSubmit={handleSend} className="flex gap-2">
//           <input
//             type="text"
//             value={newMessage}
//             onChange={(e) => setNewMessage(e.target.value)}
//             placeholder="Type your message..."
//             className="flex-1 border border-gray-300 rounded-lg px-3 py-2 
//               focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
//           />
//           <button
//             type="submit"
//             className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
//           >
//             Send
//           </button>
//         </form>
//       </div>
//     </div>
//   );
// }

import { useState } from "react";

export default function WorkerMessage() {
  const [messages, setMessages] = useState([
    { id: 1, from: "Admin", text: "Please check complaint #1021.", time: "10:24 AM" },
    { id: 2, from: "Citizen", text: "Thank you for resolving my issue!", time: "09:50 AM" },
    { id: 3, from: "Admin", text: "Update complaint #1023 asap.", time: "08:45 AM" },
    { id: 4, from: "Citizen", text: "Is my complaint resolved?", time: "08:30 AM" },
  ]);
  
  const [newMessage, setNewMessage] = useState("");
  const [view, setView] = useState<"Admin" | "Citizen">("Admin"); // 🆕 toggle state

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    const message = {
      id: Date.now(),
      from: "You",
      text: newMessage,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, message]);
    setNewMessage("");
  };

  return (
    <div className="min-h-screen flex flex-col items-center bg-gradient-to-br from-blue-50 via-white to-blue-100 p-4">
      <div className="w-full max-w-2xl bg-white rounded-xl shadow-lg border border-blue-100 p-6 flex flex-col h-[80vh]">
        {/* Header */}
        <div className="text-center mb-4">
          <h1 className="text-2xl font-bold text-gray-800">Worker Messages 💬</h1>
          <p className="text-sm text-gray-500">Communicate with admin or citizens</p>
        </div>

        {/* 🆕 Toggle Buttons */}
        <div className="flex justify-center gap-4 mb-4">
          <button
            onClick={() => setView("Admin")}
            className={`px-4 py-2 rounded-full text-sm font-medium border 
              ${view === "Admin" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"}`}
          >
            Admin
          </button>
          <button
            onClick={() => setView("Citizen")}
            className={`px-4 py-2 rounded-full text-sm font-medium border 
              ${view === "Citizen" ? "bg-blue-600 text-white" : "bg-gray-200 text-gray-700"}`}
          >
            Citizens
          </button>
        </div>

        {/* Messages area */}
        <div className="flex-1 overflow-y-auto border rounded-lg p-3 mb-4 bg-gray-50 space-y-3">
          {messages
            .filter((msg) => msg.from === view || msg.from === "You")
            .map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.from === "You" ? "justify-end" : "justify-start"}`}
              >
                <div
                  className={`p-3 rounded-2xl max-w-[75%] shadow-sm ${
                    msg.from === "You"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-200 text-gray-800"
                  }`}
                >
                  <p className="text-sm font-medium">{msg.from}</p>
                  <p className="text-sm">{msg.text}</p>
                  <p className="text-xs opacity-80 mt-1 text-right">{msg.time}</p>
                </div>
              </div>
            ))}
        </div>

        {/* Input field */}
        <form onSubmit={handleSend} className="flex gap-2">
          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            placeholder="Type your message..."
            className="flex-1 border border-gray-300 rounded-lg px-3 py-2 
              focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
          />
          <button
            type="submit"
            className="px-5 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
          >
            Send
          </button>
        </form>
      </div>
    </div>
  );
}

