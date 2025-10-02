import { Link } from "react-router-dom"

export default function Hero() {
  return (
    <div className="bg-blue-100 py-20 text-center">
      <h1 className="text-4xl font-bold mb-4">Welcome to Shikayat Seva</h1>
      <p className="mb-6">Submit and track government complaints easily</p>
      <Link to="/submit-complaint" className="bg-yellow-500 px-6 py-3 text-black rounded-lg text-lg">
        Submit Complaint
      </Link>
    </div>
  )
}
