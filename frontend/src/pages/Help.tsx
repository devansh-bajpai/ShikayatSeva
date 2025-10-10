// const faqs = [
//   { q: "How can I submit a complaint?", a: "Go to the Submit Complaint page and fill in the form." },
//   { q: "How do I track my complaint?", a: "Use your tracking ID in the Track Complaint section." },
//   { q: "What if my complaint is not resolved?", a: "Contact the escalation team via the Help Center." },
// ]

// export default function Help() {
//   return (
//     <div className="p-6 max-w-3xl mx-auto">
//       <h2 className="text-2xl font-bold mb-4">Help Center</h2>

//       <h3 className="text-lg font-semibold mb-2">FAQs</h3>
//       <div className="space-y-3 mb-6">
//         {faqs.map((f, i) => (
//           <div key={i} className="border-b pb-2">
//             <p className="font-medium">{f.q}</p>
//             <p className="text-gray-600">{f.a}</p>
//           </div>
//         ))}
//       </div>

//       <h3 className="text-lg font-semibold mb-2">Contact Centers</h3>
//       <p className="mb-4">Toll-free: <span className="font-bold">1800-123-456</span></p>
//       <p>Email: <a href="mailto:support@gov.in" className="text-blue-600">support@gov.in</a></p>
//     </div>
//   )
// }
import { useState } from "react";

const initialFaqs = [
  { q: "How can I submit a complaint?", a: "Go to 'Submit Complaint' page, fill out the form and submit." },
  { q: "How do I track my complaint?", a: "Use the 'Track Complaint' page with your complaint ID or email." },
  { q: "What if I don’t get a response?", a: "You can escalate your complaint by contacting the Help Center via phone or email." },
];

export default function HelpCenter() {
  const [faqs, setFaqs] = useState(initialFaqs);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [newQuestion, setNewQuestion] = useState("");
  const [newAnswer, setNewAnswer] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (newQuestion.trim() && newAnswer.trim()) {
      setFaqs([...faqs, { q: newQuestion, a: newAnswer }]);
      setNewQuestion("");
      setNewAnswer("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white px-4 py-10">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-10 text-center">Help Center</h2>

        {/* FAQ Section */}
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="border border-gray-700 rounded-lg bg-gray-800 hover:bg-gray-700 transition-all p-5 shadow-md"
            >
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className="w-full flex justify-between items-center text-left text-lg font-medium focus:outline-none"
              >
                {faq.q}
                <span className="text-2xl">{openIndex === i ? "−" : "+"}</span>
              </button>
              {openIndex === i && (
                <p className="mt-3 text-gray-300 transition-all duration-300">{faq.a}</p>
              )}
            </div>
          ))}
        </div>

        {/* Ask a Question Form */}
        <div className="mt-12 bg-gray-800 p-6 rounded-lg shadow-lg">
          <h3 className="text-2xl font-semibold mb-4">Ask a Question</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 text-sm text-gray-300">Your Question</label>
              <input
                type="text"
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
                required
              />
            </div>
            <div>
              <label className="block mb-1 text-sm text-gray-300">Answer</label>
              <textarea
                value={newAnswer}
                onChange={(e) => setNewAnswer(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500 text-white"
                rows={3}
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 transition px-6 py-2 rounded font-medium"
            >
              Submit Question
            </button>
          </form>
        </div>

        {/* Contact Support */}
        <div className="mt-16 text-center border-t border-gray-700 pt-8">
          <h3 className="text-xl font-semibold mb-2">Contact Support</h3>
          <p className="text-gray-300">Email: <a href="mailto:support@govgrievance.com" className="underline">support@govgrievance.com</a></p>
          <p className="text-gray-300">Helpline: <a href="tel:+911800123456" className="underline">+91-1800-123-456</a></p>
        </div>
      </div>
    </div>
  );
}
