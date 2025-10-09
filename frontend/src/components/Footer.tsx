// export default function Footer() {
//   return (
//     <footer className="bg-gray-800 text-white p-6 text-center mt-10">
//       <div className="space-x-4">
//         <a href="#">Privacy Policy</a>
//         <a href="#">Terms</a>
//         <a href="#">Contact</a>
//       </div>
      
//       <div className="mt-2 text-sm">© 2025 Shikayat Seva</div>
//       <footer className="p-4 text-center">
//       <p>© 2025 City Complaint Portal</p>
//       <a href="/admin-login" className="ml-4 text-blue-600 hover:underline text-sm">
//         Admin
//       </a>
//     </footer>
//     </footer>
//   )
// }


export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 px-6 py-8 mt-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-sm">
        {/* Left: Links */}
        <div className="flex flex-wrap justify-center md:justify-start gap-6">
          <a href="#" className="hover:text-white transition">Privacy Policy</a>
          <a href="#" className="hover:text-white transition">Terms</a>
          <a href="#" className="hover:text-white transition">Contact</a>
        </div>

        {/* Right: Admin Link */}
        <div className="flex items-center gap-4">
          <p>© 2025 Shikayat Seva</p>
        </div>
      </div>
    </footer>
  );
}
