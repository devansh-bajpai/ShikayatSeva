const testimonials = [
  {
    name: "Amit Sharma",
    dept: "Water Supply",
    text: "I submitted a complaint about water leakage, and it was resolved in just 3 days. Very impressed!",
  },
  {
    name: "Neha Patel",
    dept: "Healthcare",
    text: "The grievance system helped me escalate my hospital issue quickly. Great service!",
  },
]

export default function Testimonials() {
  return (
    <div className="max-w-4xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Success Stories</h2>
      <div className="grid gap-6 md:grid-cols-2">
        {testimonials.map((t, i) => (
          <div key={i} className="p-6 border rounded-lg shadow-sm bg-white">
            <p className="text-gray-700 italic">“{t.text}”</p>
            <h4 className="mt-4 font-semibold">{t.name}</h4>
            <p className="text-sm text-gray-500">{t.dept}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
