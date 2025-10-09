

// import { Link } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";
// import { useState } from "react";

// export default function Navbar() {
//   const { user } = useAuth();
//   const [menuOpen, setMenuOpen] = useState(false);

//   return (
//     <nav className="bg-blue-900 text-white sticky top-0 z-50 shadow-md">
//       <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
//         {/* Logo */}
//         <div className="text-2xl font-bold tracking-wide">
//           <Link to="/" className="hover:text-yellow-400 transition">
//             Shikayat Seva
//           </Link>
//         </div>

//         {/* Desktop Menu */}
//         <div className="hidden md:flex items-center space-x-6 text-sm font-medium">
//           <Link to="/" className="hover:text-yellow-400 transition duration-200">
//             Home
//           </Link>
//           <Link
//             to="/submit-complaint"
//             className="bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold hover:bg-yellow-300 transition duration-200"
//           >
//             Submit Complaint
//           </Link>
//           <Link to="/track" className="hover:text-yellow-400 transition duration-200">
//             Track Complaint
//           </Link>
//           <Link to="/testimonials" className="hover:text-yellow-400 transition duration-200">
//             Testimonials
//           </Link>
//           <Link to="/reviews" className="hover:text-yellow-400 transition duration-200">
//             Reviews
//           </Link>
//           <Link to="/help" className="hover:text-yellow-400 transition duration-200">
//             Help Center
//           </Link>
//         </div>

//         {/* Auth Button */}
//         <div className="hidden md:block">
//           {user ? (
//             <Link
//               to="/dashboard"
//               className="hover:text-yellow-400 text-sm font-medium transition"
//             >
//               My Profile
//             </Link>
//           ) : (
//             <Link
//               to="/auth"
//               className="hover:text-yellow-400 text-sm font-medium transition"
//             >
//               Sign In
//             </Link>
//           )}
//         </div>

//         {/* Mobile Menu Button */}
//         <button
//           className="md:hidden text-white focus:outline-none"
//           onClick={() => setMenuOpen(!menuOpen)}
//           aria-label="Toggle Menu"
//         >
//           <svg
//             className="w-6 h-6"
//             fill="none"
//             stroke="currentColor"
//             viewBox="0 0 24 24"
//             xmlns="http://www.w3.org/2000/svg"
//           >
//             {menuOpen ? (
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M6 18L18 6M6 6l12 12"
//               />
//             ) : (
//               <path
//                 strokeLinecap="round"
//                 strokeLinejoin="round"
//                 strokeWidth={2}
//                 d="M4 6h16M4 12h16M4 18h16"
//               />
//             )}
//           </svg>
//         </button>
//       </div>

//       {/* Mobile Menu */}
//       {menuOpen && (
//         <div className="md:hidden px-4 pb-4 space-y-3 text-sm font-medium bg-blue-800">
//           <Link
//             to="/"
//             className="block hover:text-yellow-400 transition"
//             onClick={() => setMenuOpen(false)}
//           >
//             Home
//           </Link>
//           <Link
//             to="/submit-complaint"
//             className="block bg-yellow-400 text-black px-4 py-2 rounded-md font-semibold hover:bg-yellow-300 transition"
//             onClick={() => setMenuOpen(false)}
//           >
//             Submit Complaint
//           </Link>
//           <Link
//             to="/track"
//             className="block hover:text-yellow-400 transition"
//             onClick={() => setMenuOpen(false)}
//           >
//             Track Complaint
//           </Link>
//           <Link
//             to="/testimonials"
//             className="block hover:text-yellow-400 transition"
//             onClick={() => setMenuOpen(false)}
//           >
//             Testimonials
//           </Link>
//           <Link
//             to="/reviews"
//             className="block hover:text-yellow-400 transition"
//             onClick={() => setMenuOpen(false)}
//           >
//             Reviews
//           </Link>
//           <Link
//             to="/help"
//             className="block hover:text-yellow-400 transition"
//             onClick={() => setMenuOpen(false)}
//           >
//             Help Center
//           </Link>
//           {user ? (
//             <Link
//               to="/dashboard"
//               className="block hover:text-yellow-400 transition"
//               onClick={() => setMenuOpen(false)}
//             >
//               My Profile
//             </Link>
//           ) : (
//             <Link
//               to="/auth"
//               className="block hover:text-yellow-400 transition"
//               onClick={() => setMenuOpen(false)}
//             >
//               Sign In
//             </Link>
//           )}
//         </div>
//       )}
//     </nav>
//   );
// }


import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useState } from "react";

export default function Navbar() {
  const { user } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="bg-blue-950/80 backdrop-blur-md text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        {/* Logo */}
        <div className="text-2xl md:text-3xl font-extrabold tracking-wide text-white hover:text-yellow-400 transition duration-300">
          <Link to="/">Shikayat Seva</Link>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-8 text-sm font-medium tracking-wide">
          <Link
            to="/"
            className="hover:text-yellow-400 transition duration-300"
          >
            Home
          </Link>
          <Link
            to="/submit-complaint"
            className="bg-yellow-400 text-black px-4 py-2 rounded-full font-semibold shadow hover:bg-yellow-300 transition duration-300"
          >
            Submit Complaint
          </Link>
          <Link
            to="/track"
            className="hover:text-yellow-400 transition duration-300"
          >
            Track Complaint
          </Link>
          <Link
            to="/testimonials"
            className="hover:text-yellow-400 transition duration-300"
          >
            Testimonials
          </Link>
          <Link
            to="/reviews"
            className="hover:text-yellow-400 transition duration-300"
          >
            Reviews
          </Link>
          <Link
            to="/help"
            className="hover:text-yellow-400 transition duration-300"
          >
            Help Center
          </Link>
        </div>

        {/* Auth Button */}
        <div className="hidden md:block">
          {user ? (
            <Link
              to="/dashboard"
              className="hover:text-yellow-400 transition font-semibold"
            >
              My Profile
            </Link>
          ) : (
            <Link
              to="/auth"
              className="hover:text-yellow-400 transition font-semibold"
            >
              Sign In
            </Link>
          )}
        </div>

        {/* Hamburger Icon for Mobile */}
        <button
          className="md:hidden focus:outline-none text-white"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-7 h-7"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
            xmlns="http://www.w3.org/2000/svg"
          >
            {menuOpen ? (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            ) : (
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            )}
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden px-6 pb-4 space-y-4 text-sm font-medium bg-blue-900/90 backdrop-blur-md">
          <Link to="/" onClick={() => setMenuOpen(false)} className="block hover:text-yellow-400 transition">
            Home
          </Link>
          <Link
            to="/submit-complaint"
            onClick={() => setMenuOpen(false)}
            className="block bg-yellow-400 text-black px-4 py-2 rounded-full font-semibold shadow hover:bg-yellow-300 transition"
          >
            Submit Complaint
          </Link>
          <Link to="/track" onClick={() => setMenuOpen(false)} className="block hover:text-yellow-400 transition">
            Track Complaint
          </Link>
          <Link to="/testimonials" onClick={() => setMenuOpen(false)} className="block hover:text-yellow-400 transition">
            Testimonials
          </Link>
          <Link to="/reviews" onClick={() => setMenuOpen(false)} className="block hover:text-yellow-400 transition">
            Reviews
          </Link>
          <Link to="/help" onClick={() => setMenuOpen(false)} className="block hover:text-yellow-400 transition">
            Help Center
          </Link>
          {user ? (
            <Link to="/dashboard" onClick={() => setMenuOpen(false)} className="block hover:text-yellow-400 transition">
              My Profile
            </Link>
          ) : (
            <Link to="/auth" onClick={() => setMenuOpen(false)} className="block hover:text-yellow-400 transition">
              Sign In
            </Link>
          )}
        </div>
      )}
    </nav>
  );
}
