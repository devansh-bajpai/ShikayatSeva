import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"

const data = [
  { department: "Electricity", rating: 4.2 },
  { department: "Water Supply", rating: 3.8 },
  { department: "Transport", rating: 4.5 },
]

export default function ReviewsPage() {
  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-6">Reviews & Ratings</h2>
      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data}>
          <XAxis dataKey="department" />
          <YAxis domain={[0, 5]} />
          <Tooltip />
          <Bar dataKey="rating" fill="#2563eb" />
        </BarChart>
      </ResponsiveContainer>
      <p className="mt-4 text-gray-600">Average citizen satisfaction scores per department (out of 5).</p>
    </div>
  )
}
