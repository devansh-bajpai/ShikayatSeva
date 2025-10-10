import { useAuth } from "../../context/AuthContext";
import { useEffect, useState } from "react";
import { db } from "../../firebase";
import {
  collection,
  query,
  where,
  onSnapshot,
  updateDoc,
  doc,
} from "firebase/firestore";
import { toast } from "react-hot-toast";

interface Complaint {
  id: string;
  title: string;
  description: string;
  department: string;
  status: string;
  deadline?: any; // Can be Firestore Timestamp or string
  assignedWorkerId?: string;
  assignedWorkerEmail?: string;
}

const tabs = ["Pending", "In Progress", "Resolved"];

export default function WorkerDashboard() {
  const { user, loading } = useAuth();
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [updatingId, setUpdatingId] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState("Pending");

  useEffect(() => {
    if (loading || !user) return;

    const q = query(
      collection(db, "complaints"),
      where("assignedWorkerEmail", "==", user.email)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
    const arr: Complaint[] = snapshot.docs.map((d) => ({
        ...(d.data() as Complaint),
        id: d.id, // ✅ fix: overwrite any potential `id` in data
    }));
    setComplaints(arr);
    });

    return () => unsubscribe();
  }, [user, loading]);

  const markInProgress = async (id: string) => {
    setUpdatingId(id);
    try {
      const docRef = doc(db, "complaints", id);
      await updateDoc(docRef, { status: "In Progress" });
      toast.success("Marked as In Progress!");
    } catch (error) {
      toast.error("Failed to update.");
    } finally {
      setUpdatingId(null);
    }
  };

  const filteredComplaints = complaints.filter(
    (c) => c.status === activeTab
  );

  if (loading) return <p className="text-center mt-10">Loading...</p>;

  return (
    <div className="min-h-screen bg-gray-100">
      <div className="max-w-5xl mx-auto p-6">
        <h2 className="text-3xl font-bold mb-6 text-gray-800">
          Assigned Complaints
        </h2>

        {/* 🗂 Tabs */}
        <div className="flex space-x-4 mb-6">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-full font-semibold transition ${
                activeTab === tab
                  ? "bg-blue-600 text-white shadow"
                  : "bg-gray-200 text-gray-700 hover:bg-gray-300"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* 💬 Complaints List */}
        {filteredComplaints.length === 0 ? (
          <p className="text-gray-500">No complaints under "{activeTab}" status.</p>
        ) : (
          filteredComplaints.map((c) => (
            <div
              key={c.id}
              className="bg-white shadow rounded-lg p-4 mb-4 border border-gray-200"
            >
              <h3 className="text-xl font-semibold text-gray-800">{c.title}</h3>
              <p className="text-gray-600">{c.description}</p>
              <p className="text-sm text-gray-500 mt-1">Dept: {c.department}</p>

              {/* 🕒 Safe deadline rendering */}
              <p className="text-sm text-gray-500">
                Deadline:{" "}
                {c.deadline
                  ? typeof c.deadline === "object" && "seconds" in c.deadline
                    ? new Date(c.deadline.seconds * 1000).toLocaleString()
                    : c.deadline
                  : "3 days"}
              </p>

              {/* 📍 Status */}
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

              {/* ✅ Show Button only for Pending */}
              {c.status === "Pending" && (
                <button
                  onClick={() => markInProgress(c.id)}
                  disabled={updatingId === c.id}
                  className={`mt-3 px-3 py-1 text-white rounded text-sm transition ${
                    updatingId === c.id
                      ? "bg-gray-400 cursor-not-allowed"
                      : "bg-blue-600 hover:bg-blue-700"
                  }`}
                >
                  {updatingId === c.id ? "Updating..." : "Mark In Progress"}
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
