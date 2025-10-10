// import { Link } from "react-router-dom"

// export default function Hero() {
//   return (
//     <div className="bg-blue-100 py-20 text-center">
//       <h1 className="text-4xl font-bold mb-4">Welcome to Shikayat Seva</h1>
//       <p className="mb-6">Submit and track government complaints easily</p>
//       <Link to="/submit-complaint" className="bg-yellow-500 px-6 py-3 text-black rounded-lg text-lg">
//         Submit Complaint
//       </Link>
//     </div>
//   )
// }


import { Link } from "react-router-dom";
import { SparklesIcon, ClipboardDocumentCheckIcon, ChatBubbleBottomCenterTextIcon } from "@heroicons/react/24/solid";
import React from "react";
export default function Hero() {
  return (
    <div className="relative bg-[#101829] overflow-hidden">
      {/* Background pattern overlay */}
      <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10 bg-repeat"></div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-white leading-tight mb-4">
          Welcome to <span className="text-yellow-400">Shikayat Seva</span>
        </h1>

        <p className="text-lg text-gray-300 mb-8">
          Easily submit, track, and resolve your city complaints with just a few clicks.
        </p>

        <Link
          to="/submit-complaint"
          className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-semibold text-lg px-6 py-3 rounded-full shadow-md transition duration-300"
        >
          🚀 Submit Complaint
        </Link>

        {/* Feature Cards Section */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<i className="fas fa-file-alt text-yellow-400 text-3xl"></i>}
            title="Easy Complaint Submission"
            description="Log your complaints in under a minute using our intuitive form."
          />
          <FeatureCard
            icon={<i className="fas fa-bolt text-yellow-400 text-3xl"></i>}
            title="Live Complaint Tracking"
            description="Track your complaint status and updates in real-time."
          />
          <FeatureCard
            icon={<i className="fas fa-headset text-yellow-400 text-3xl"></i>}
            title="Support & Help Center"
            description="Connect with officials or browse FAQs to resolve your queries."
          />
        </div>
      </div>
    </div>
  )
}

/* 🟦 FeatureCard Component (dark-themed, visually balanced) */
function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode
  title: string
  description: string
}) {
  return (
    <div className="bg-[#1E2939] rounded-2xl shadow-md p-6 text-center hover:shadow-xl hover:bg-[#253246] transition-all duration-300 border border-white/5">
      {/* Icon */}
      <div className="flex justify-center mb-4">
        <div className="p-3 bg-[#2A3A4F] rounded-full shadow-inner">
          {icon}
        </div>
      </div>

      {/* Title */}
      <h3 className="text-lg font-semibold mb-2 text-white tracking-wide">
        {title}
      </h3>

      {/* Description */}
      <p className="text-gray-300 text-sm leading-relaxed">
        {description}
      </p>
    </div>
  )
}
