import { useState } from "react"

type Testimonial = {
  id: number
  name: string
  department: string
  region: string
  message: string
}

const sampleTestimonials: Testimonial[] = [
  { id: 1, name: "Ravi Kumar", department: "Electricity", region: "Delhi", message: "My complaint was resolved within 2 days." },
  { id: 2, name: "Anjali Sharma", department: "Water Supply", region: "Mumbai", message: "Quick and effective response!" },
  { id: 3, name: "Suresh Patel", department: "Transport", region: "Gujarat", message: "Issue fixed very professionally." },
]

export default function TestimonialsPage() {
  const [filter, setFilter] = useState("")

  const filtered = filter
    ? sampleTestimonials.filter(t => t.department === filter)
    : sampleTestimonials

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Testimonials</h2>

      <select value={filter} onChange={(e) => setFilter(e.target.value)} className="border p-2 mb-4">
        <option value="">All Departments</option>
        <option value="Electricity">Electricity</option>
        <option value="Water Supply">Water Supply</option>
        <option value="Transport">Transport</option>
      </select>

      <div className="grid md:grid-cols-2 gap-6">
        {filtered.map(t => (
          <div key={t.id} className="border p-4 rounded shadow bg-white">
            <h3 className="font-semibold">{t.name} ({t.region})</h3>
            <p className="text-sm text-gray-500">{t.department}</p>
            <p className="mt-2">{t.message}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
