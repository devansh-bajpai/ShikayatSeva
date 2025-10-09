// import { useEffect, useState } from "react";
// import { db } from "./../../firebase";
// import { collection, query, where, onSnapshot } from "firebase/firestore";
// import { useAuth } from "../../context/AuthContext";

// export default function WorkerDashboard() {
//   const { user } = useAuth();
//   const [assignedComplaints, setAssignedComplaints] = useState<any[]>([]);

//   useEffect(() => {
//     if (!user) return;

//     // Fetch only complaints assigned to this worker
//     const q = query(
//       collection(db, "complaints"),
//       where("assignedWorkerEmail", "==", user.email)
//     );

//     const unsubscribe = onSnapshot(q, (snapshot) => {
//       const data = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
//       setAssignedComplaints(data);
//     });

//     return () => unsubscribe();
//   }, [user]);

//   return (
//     <div className="max-w-4xl mx-auto mt-10 p-6 bg-white rounded shadow">
//       <h2 className="text-2xl font-bold mb-4">Worker Dashboard</h2>
//       {assignedComplaints.length === 0 ? (
//         <p>No complaints assigned to you yet.</p>
//       ) : (
//         <ul>
//           {assignedComplaints.map((complaint) => (
//             <li key={complaint.id} className="border-b py-2">
//               <p className="font-semibold">{complaint.title}</p>
//               <p>{complaint.description}</p>
//               <p>Status: {complaint.status}</p>
//             </li>
//           ))}
//         </ul>
//       )}
//     </div>
//   );
// }

//import NavbarWorker from "../../components/NavbarWorker"
import { useAuth } from "../../context/AuthContext"
import { useEffect, useState } from "react"
import { db } from "../../firebase"
import { collection, query, where, onSnapshot, updateDoc, doc } from "firebase/firestore"
import { toast } from "react-hot-toast"

interface Complaint {
  id: string
  title: string
  description: string
  department: string
  status: string
  deadline?: string
  assignedWorkerId?: string
}

export default function WorkerDashboard() {
  const { user, loading } = useAuth()
  const [complaints, setComplaints] = useState<Complaint[]>([])

  useEffect(() => {
    if (loading || !user) return
    const q = query(collection(db, "complaints"), where("assignedWorkerId", "==", user.uid))
    const unsubscribe = onSnapshot(q, (snapshot) => {
      setComplaints(snapshot.docs.map((d) => ({ id: d.id, ...d.data() })) as Complaint[])
    })
    return () => unsubscribe()
  }, [user, loading])
  //You can prevent multiple clicks while updating:
  const [updatingId, setUpdatingId] = useState<string | null>(null)

    const markInProgress = async (id: string) => {
    setUpdatingId(id)
    try {
        const docRef = doc(db, "complaints", id)
        await updateDoc(docRef, { status: "In Progress" })
        toast.success("Marked as In Progress!")
    } catch (error) {
        toast.error("Failed to update.")
    } finally {
        setUpdatingId(null)
    }
    }


  if (loading) return <p className="text-center mt-10">Loading...</p>

  return (
    <div className="min-h-screen bg-gray-100">
      
      <div className="max-w-5xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">Assigned Complaints</h2>

        {complaints.length === 0 ? (
          <p className="text-gray-500">No complaints assigned yet.</p>
        ) : (
          complaints.map((c) => (
            <div
              key={c.id}
              className="bg-white shadow rounded-lg p-4 mb-4 border border-gray-200"
            >
              <h3 className="text-xl font-semibold text-gray-800">{c.title}</h3>
              <p className="text-gray-600">{c.description}</p>
              <p className="text-sm text-gray-500 mt-1">Dept: {c.department}</p>
              <p className="text-sm text-gray-500">Deadline: {c.deadline || "3 days"}</p>
              <p className="text-sm mt-2">
                Status:{" "}
                <span
                  className={`font-semibold ${
                    c.status === "Pending"
                      ? "text-yellow-600"
                      : c.status === "In Progress"
                      ? "text-blue-600"
                      : "text-green-600"
                  }`}
                >
                  {c.status}
                </span>
              </p>

              {c.status === "Pending" && (
                <button
                  onClick={() => markInProgress(c.id)}
                  className="mt-3 px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition text-sm"
                >
                  Mark In Progress
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  )
}

