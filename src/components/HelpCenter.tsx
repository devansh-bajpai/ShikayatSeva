import { useState } from "react"

const faqs = [
  { q: "How can I submit a complaint?", a: "Go to 'Submit Complaint' page, fill out the form and submit." },
  { q: "How do I track my complaint?", a: "Use the 'Track Complaint' page with your complaint ID or email." },
  { q: "What if I don’t get a response?", a: "You can escalate your complaint by contacting the Help Center via phone or email." },
]

export default function HelpCenter() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h2 className="text-3xl font-bold mb-6">Help Center</h2>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border rounded-lg p-4 bg-gray-50">
            <button
              onClick={() => setOpenIndex(openIndex === i ? null : i)}
              className="w-full flex justify-between items-center text-left font-semibold"
            >
              {faq.q}
              <span>{openIndex === i ? "−" : "+"}</span>
            </button>
            {openIndex === i && <p className="mt-2 text-gray-600">{faq.a}</p>}
          </div>
        ))}
      </div>

      <div className="mt-10">
        <h3 className="text-xl font-semibold mb-2">Contact Support</h3>
        <p>Email: support@govgrievance.com</p>
        <p>Helpline: +91-1800-123-456</p>
      </div>
    </div>
  )
}
