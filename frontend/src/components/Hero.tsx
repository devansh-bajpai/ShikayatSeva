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
    <div className="relative bg-gradient-to-br from-blue-50 via-white to-blue-100 overflow-hidden">
      {/* Background pattern overlay */}
      <div className="absolute inset-0 bg-[url('/pattern.svg')] opacity-10 bg-repeat"></div>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-6 py-20 relative z-10 text-center">
        <h1 className="text-4xl md:text-5xl font-extrabold text-blue-900 leading-tight mb-4">
          Welcome to <span className="text-yellow-500">Shikayat Seva</span>
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Easily submit, track, and resolve your city complaints with a few clicks.
        </p>

        <Link
          to="/submit-complaint"
          className="inline-block bg-yellow-400 hover:bg-yellow-300 text-black font-semibold text-lg px-6 py-3 rounded-full shadow-md transition duration-300"
        >
          🚀 Submit Complaint
        </Link>

        {/* Feature Cards */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          <FeatureCard
            icon={<ClipboardDocumentCheckIcon className="w-10 h-10 text-yellow-500" />}
            title="Easy Complaint Submission"
            description="Log your complaints in under a minute using a user-friendly form."
          />
          <FeatureCard
            icon={<SparklesIcon className="w-10 h-10 text-yellow-500" />}
            title="Live Complaint Tracking"
            description="Track your complaint status and updates in real-time."
          />
          <FeatureCard
            icon={<ChatBubbleBottomCenterTextIcon className="w-10 h-10 text-yellow-500" />}
            title="Support & Help Center"
            description="Connect with officials or browse FAQs to resolve your queries."
          />
        </div>
      </div>
    </div>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: React.ReactNode;
  title: string;
  description: string;
}) {
  return (
    <div className="bg-white hover:shadow-xl transition-shadow duration-300 rounded-xl p-6 text-left border border-gray-100">
      <div className="mb-4">{icon}</div>
      <h3 className="text-lg font-semibold text-blue-800 mb-2">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}