const faqs = [
  { q: "How can I submit a complaint?", a: "Go to the Submit Complaint page and fill in the form." },
  { q: "How do I track my complaint?", a: "Use your tracking ID in the Track Complaint section." },
  { q: "What if my complaint is not resolved?", a: "Contact the escalation team via the Help Center." },
]

export default function Help() {
  return (
    <div className="p-6 max-w-3xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Help Center</h2>

      <h3 className="text-lg font-semibold mb-2">FAQs</h3>
      <div className="space-y-3 mb-6">
        {faqs.map((f, i) => (
          <div key={i} className="border-b pb-2">
            <p className="font-medium">{f.q}</p>
            <p className="text-gray-600">{f.a}</p>
          </div>
        ))}
      </div>

      <h3 className="text-lg font-semibold mb-2">Contact Centers</h3>
      <p className="mb-4">Toll-free: <span className="font-bold">1800-123-456</span></p>
      <p>Email: <a href="mailto:support@gov.in" className="text-blue-600">support@gov.in</a></p>
    </div>
  )
}
