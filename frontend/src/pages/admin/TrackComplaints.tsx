import { useEffect, useState } from "react"
import { db } from "../../firebase"
import {
  collection,
  query,
  onSnapshot,
  updateDoc,
  doc,
  Timestamp,
} from "firebase/firestore"
import { useAuth } from "../../context/AuthContext"

interface Complaint {
  id: string
  userId: string
  title: string
  description: string
  department: string
  phone: number
  status?: string
  createdAt?: Timestamp
}

export default function TrackComplaints() {
  const { user, loading } = useAuth()
  const [fetchedArray, setFetchedArray] = useState<Complaint[]>([])
  const [filter, setFilter] = useState<string>("")
  const [selectedStatus, setSelectedStatus] = useState<{ [id: string]: string }>(
    {}
  )
  const [successMsg, setSuccessMsg] = useState<string>("")

  useEffect(() => {
    if (loading || !user) return;

    // Only allow admin email
    if (user.email !== "admin@shikayatseva.com") return;

    const complaintRef = collection(db, "complaints");
    const q = query(complaintRef);

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const complaints = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      })) as Complaint[];
      setFetchedArray(complaints);
    });

    return () => unsubscribe();
  }, [user, loading]);

  const handleStatusChange = (id: string, value: string) => {
    setSelectedStatus((prev) => ({ ...prev, [id]: value }));
  };

  const updateComplaintStatus = async (id: string, newStatus: string) => {
    try {
      await updateDoc(doc(db, "complaints", id), { status: newStatus });
      setSuccessMsg("Status updated successfully!");
      setTimeout(() => setSuccessMsg(""), 2000);
    } catch (err) {
      setSuccessMsg("Failed to update status.");
      setTimeout(() => setSuccessMsg(""), 2000);
    }
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-gray-500 text-lg">Loading complaints...</p>
      </div>
    )
  }

  if (!user || user.email !== "admin@shikayatseva.com") {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="text-red-600 text-lg font-semibold">
          Access denied. Admins only.
        </p>
      </div>
    )
  }

  return (
    <div className="p-6 min-h-screen bg-gray-100">
      <h2 className="text-3xl font-bold mb-6 text-center text-gray-800">
        Admin — Manage Complaints
      </h2>

      {/* ✅ Department Filter */}
      <div className="flex justify-center mb-6">
        <select
          onChange={(e) => setFilter(e.target.value)}
          value={filter}
          className="border p-2 rounded shadow-sm"
        >
          <option value="">All Departments</option>
          <option value="Electricity">Electricity</option>
          <option value="Water Supply">Water Supply</option>
          <option value="Public Works">Public Works</option>
          <option value="Sanitation">Sanitation</option>
          <option value="Healthcare">Healthcare</option>
          <option value="Other">Other</option>
        </select>
      </div>

      {/* ✅ Complaints List */}
      <div className="flex flex-wrap justify-center">
        {fetchedArray
          .filter((c) => !filter || c.department === filter)
          .map((complaint) => (
            <div
              key={complaint.id}
              className="flex flex-col justify-between p-4 bg-white rounded-lg shadow-md m-3 w-80 border border-gray-200 hover:shadow-lg transition"
            >
              <div>
                <h2 className="text-xl font-bold mb-1 text-gray-800">
                  {complaint.title}
                </h2>
                <p className="text-sm text-gray-600 mb-1">
                  Dept: {complaint.department}
                </p>
                <p className="text-sm text-gray-600 mb-1">
                  Phone: {complaint.phone}
                </p>
                <p className="text-gray-700 text-sm mb-2 line-clamp-3">
                  {complaint.description}
                </p>
              </div>

              <div className="text-sm text-gray-500 mt-2">
                <p>
                  Status:{" "}
                  <span className="font-semibold text-green-700">
                    {complaint.status || "Pending"}
                  </span>
                </p>
                <p>
                  Submitted:{" "}
                  {complaint.createdAt
                    ? complaint.createdAt.toDate().toLocaleString()
                    : "N/A"}
                </p>
              </div>

              {/* ✅ Status Update Dropdown */}
              <div className="mt-3 flex items-center justify-between">
                <select
                  className="border rounded p-1 text-sm"
                  value={selectedStatus[complaint.id] ?? complaint.status ?? "Pending"}
                  onChange={(e) => handleStatusChange(complaint.id, e.target.value)}
                >
                  <option value="Pending">Pending</option>
                  <option value="In Progress">In Progress</option>
                  <option value="Resolved">Resolved</option>
                  <option value="Rejected">Rejected</option>
                </select>
                <button
                  onClick={() =>
                    updateComplaintStatus(
                      complaint.id,
                      selectedStatus[complaint.id] ?? complaint.status ?? "Pending"
                    )
                  }
                  className="px-3 py-1 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition"
                >
                  Update
                </button>
              </div>
            </div>
          ))}

        {fetchedArray.length === 0 && (
          <p className="text-gray-500 mt-10">No complaints found.</p>
        )}
      </div>

      {/* Success Message */}
      {successMsg && (
        <div className="fixed top-4 left-1/2 transform -translate-x-1/2 bg-green-100 text-green-800 px-4 py-2 rounded shadow z-50">
          {successMsg}
        </div>
      )}
    </div>
  )
}
