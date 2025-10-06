import { useEffect, useState } from "react"

type Complaint = {
  id: string
  title: string
  description: string
  department: string
  status: string
  createdAt: string
  userId: string
}

export default function AdminDashboard() {
  const [complaints, setComplaints] = useState<Complaint[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchComplaints = async () => {
      const token = localStorage.getItem("adminToken")
      const res = await fetch("http://localhost:5000/api/admin/complaints", {
        headers: { Authorization: `Bearer ${token}` },
      })
      const data = await res.json()
      setComplaints(data)
      setLoading(false)
    }
    fetchComplaints()
  }, [])

  const updateStatus = async (id: string, status: string) => {
    const token = localStorage.getItem("adminToken")
    await fetch(`http://localhost:5000/api/admin/complaints/${id}`, {
      method: "PATCH",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({ status }),
    })
    setComplaints((prev) =>
      prev.map((c) => (c.id === id ? { ...c, status } : c))
    )
  }

  if (loading) return <p className="text-center mt-10">Loading...</p>

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">All Complaints</h2>
      <table className="min-w-full border border-gray-300">
        <thead className="bg-gray-100">
          <tr>
            <th className="p-2 border">ID</th>
            <th className="p-2 border">Title</th>
            <th className="p-2 border">Department</th>
            <th className="p-2 border">Status</th>
            <th className="p-2 border">Actions</th>
          </tr>
        </thead>
        <tbody>
          {complaints.map((c) => (
            <tr key={c.id}>
              <td className="p-2 border">{c.id}</td>
              <td className="p-2 border">{c.title}</td>
              <td className="p-2 border">{c.department}</td>
              <td className="p-2 border">{c.status}</td>
              <td className="p-2 border">
                <select
                  value={c.status}
                  onChange={(e) => updateStatus(c.id, e.target.value)}
                  className="border rounded p-1"
                >
                  <option>Pending</option>
                  <option>In Progress</option>
                  <option>Resolved</option>
                  
                </select>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
