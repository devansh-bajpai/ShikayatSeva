// import { useState } from "react"
// import { useAuth } from "../context/AuthContext"
// import { submitComplaint } from "../services/firestore"

// type LocationType = {
//   latitude: number
//   longitude: number
//   address?: string
// }

// export default function SubmitComplaint() {
//   const { user } = useAuth()
//   const [step, setStep] = useState(1)
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     phone: "",
//     department: "",
//     title: "",
//     description: "",
//   })
//   const [imageFile, setImageFile] = useState<File | null>(null)
//   const [location, setLocation] = useState<LocationType | null>(null)
//   const [submitting, setSubmitting] = useState(false)
//   const [success, setSuccess] = useState(false)

//   const handleChange = (
//     e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
//   ) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value })
//   }

//   const handleLocation = () => {
//     if ("geolocation" in navigator) {
//       navigator.geolocation.getCurrentPosition((pos) => {
//         setLocation({
//           latitude: pos.coords.latitude,
//           longitude: pos.coords.longitude,
//         })
//       })
//     } else {
//       alert("Geolocation is not supported in your browser.")
//     }
//   }

//   const handleSubmit = async () => {
//     if (!user) {
//       alert("You must be logged in to submit a complaint.")
//       return
//     }

//     setSubmitting(true)

//     try {
//       await submitComplaint({
//         userId: user.uid,
//         title: formData.title,
//         description: formData.description,
//         department: formData.department,
//         location: location || { latitude: 0, longitude: 0 },
//         imageFile: imageFile || undefined,
//       })

//       setSuccess(true)
//       setStep(1)
//       setFormData({
//         name: "",
//         email: "",
//         phone: "",
//         department: "",
//         title: "",
//         description: "",
//       })
//       setImageFile(null)
//       setLocation(null)
//     } catch (error) {
//       console.error("Error submitting complaint:", error)
//       alert("There was an error submitting your complaint.")
//     } finally {
//       setSubmitting(false)
//     }
//   }

//   if (success) {
//     return (
//       <div className="max-w-lg mx-auto mt-10 p-6 bg-green-100 rounded-lg">
//         <h2 className="text-2xl font-bold mb-4">✅ Complaint Submitted!</h2>
//         <p>Thank you. Your complaint has been recorded and is being processed.</p>
//         <button
//           onClick={() => setSuccess(false)}
//           className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg"
//         >
//           Submit Another
//         </button>
//       </div>
//     )
//   }

//   return (
//     <div className="max-w-xl mx-auto mt-10 p-6 bg-white shadow-md rounded-lg">
//       <h2 className="text-2xl font-bold mb-6">Submit Complaint</h2>

//       {step === 1 && (
//         <div>
//           <h3 className="text-lg font-semibold mb-4">Step 1: Personal Info</h3>
//           <input
//             type="text"
//             name="name"
//             placeholder="Full Name"
//             value={formData.name}
//             onChange={handleChange}
//             className="w-full p-2 mb-3 border rounded"
//           />
//           <input
//             type="email"
//             name="email"
//             placeholder="Email"
//             value={formData.email}
//             onChange={handleChange}
//             className="w-full p-2 mb-3 border rounded"
//           />
//           <input
//             type="tel"
//             name="phone"
//             placeholder="Phone"
//             value={formData.phone}
//             onChange={handleChange}
//             className="w-full p-2 mb-3 border rounded"
//           />
//           <button onClick={() => setStep(2)} className="px-4 py-2 bg-blue-600 text-white rounded-lg">
//             Next
//           </button>
//         </div>
//       )}

//       {step === 2 && (
//         <div>
//           <h3 className="text-lg font-semibold mb-4">Step 2: Complaint Details</h3>
//           <select
//             name="department"
//             value={formData.department}
//             onChange={handleChange}
//             className="w-full p-2 mb-3 border rounded"
//           >
//             <option value="">Select Department</option>
//             <option value="Electricity">Electricity</option>
//             <option value="Water Supply">Water Supply</option>
//             <option value="Public Works">Public Works</option>
//             <option value="Sanitation">Sanitation</option>
//             <option value="Healthcare">Healthcare</option>
//             <option value="Other">Other</option>
//           </select>
//           <input
//             type="text"
//             name="title"
//             placeholder="Complaint Title"
//             value={formData.title}
//             onChange={handleChange}
//             className="w-full p-2 mb-3 border rounded"
//           />
//           <textarea
//             name="description"
//             placeholder="Describe your complaint"
//             value={formData.description}
//             onChange={handleChange}
//             className="w-full p-2 mb-3 border rounded"
//             rows={4}
//           />
//           <input
//             type="file"
//             onChange={(e) => setImageFile(e.target.files?.[0] || null)}
//             className="mb-3"
//           />
//           <button
//             type="button"
//             onClick={handleLocation}
//             className="bg-gray-600 text-white px-3 py-2 rounded mb-3"
//           >
//             Get My Location
//           </button>
//           {location && (
//             <p className="text-sm text-green-600 mb-3">
//               Location: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
//             </p>
//           )}
//           <div className="flex justify-between">
//             <button
//               onClick={() => setStep(1)}
//               className="px-4 py-2 bg-gray-400 text-white rounded-lg"
//             >
//               Back
//             </button>
//             <button
//               onClick={() => setStep(3)}
//               className="px-4 py-2 bg-blue-600 text-white rounded-lg"
//             >
//               Next
//             </button>
//           </div>
//         </div>
//       )}

//       {step === 3 && (
//         <div>
//           <h3 className="text-lg font-semibold mb-4">Step 3: Review & Submit</h3>
//           <ul className="mb-4 space-y-1">
//             <li><strong>Name:</strong> {formData.name}</li>
//             <li><strong>Email:</strong> {formData.email}</li>
//             <li><strong>Phone:</strong> {formData.phone}</li>
//             <li><strong>Department:</strong> {formData.department}</li>
//             <li><strong>Title:</strong> {formData.title}</li>
//             <li><strong>Description:</strong> {formData.description}</li>
//             {location && (
//               <li>
//                 <strong>Location:</strong> {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
//               </li>
//             )}
//             {imageFile && <li><strong>Image:</strong> {imageFile.name}</li>}
//           </ul>
//           <div className="flex justify-between">
//             <button
//               onClick={() => setStep(2)}
//               className="px-4 py-2 bg-gray-400 text-white rounded-lg"
//             >
//               Back
//             </button>
//             <button
//               onClick={handleSubmit}
//               disabled={submitting}
//               className="px-4 py-2 bg-green-600 text-white rounded-lg"
//             >
//               {submitting ? "Submitting..." : "Submit Complaint"}
//             </button>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }
import { useState } from "react"
import { useAuth } from "../context/AuthContext"
// import { submitComplaint } from "../services/firestore"
import { auth, db } from "../firebase"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
type LocationType = {
  latitude: number
  longitude: number
  address?: string
}

export default function SubmitComplaint() {
  const { user } = useAuth()
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    department: "",
    title: "",
    description: "",
  })
  const [imageFile, setImageFile] = useState<File | null>(null)
  const [location, setLocation] = useState<LocationType | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [success, setSuccess] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleLocation = () => {
    if ("geolocation" in navigator) {
      navigator.geolocation.getCurrentPosition((pos) => {
        setLocation({
          latitude: pos.coords.latitude,
          longitude: pos.coords.longitude,
        })
      })
    } else {
      alert("Geolocation is not supported in your browser.")
    }
  }

  const handleSubmit = async () => {
    if (!user) {
      alert("You must be logged in to submit a complaint.")
      return
    }

    setSubmitting(true)

    try {
      // await submitComplaint({
      //   userId: user.uid,
      //   title: formData.title,
      //   description: formData.description,
      //   department: formData.department,
      //   location: location || { latitude: 0, longitude: 0 },
      //   imageFile: imageFile || undefined,
      // })
      
      const user = auth.currentUser;
      await addDoc(collection(db, "complaints"), {
        title: formData.title,
        description: formData.description,
        phone: parseInt(formData.phone),
        userId: user?.uid,
        department: formData.department,
        time: serverTimestamp()
      })

      setSuccess(true)
      setStep(1)
      setFormData({
        name: "",
        email: "",
        phone: "",
        department: "",
        title: "",
        description: "",
      })
      setImageFile(null)
      setLocation(null)
    } catch (error) {
      console.error("Error submitting complaint:", error)
      alert("There was an error submitting your complaint.")
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-[#1C2636] p-6">
     return (
    <div className="min-h-screen bg-[#1C2636] flex items-center justify-center p-6">
      <div className="bg-[#312C86] text-white rounded-2xl shadow-2xl w-full max-w-2xl p-8 border border-indigo-400/20 transition-transform hover:scale-[1.02]">
        <h2 className="text-3xl font-bold mb-6 text-center">Submit Complaint</h2>

        {/* Step 1 - Personal Info */}
        {step === 1 && (
          <>
            <h3 className="text-lg font-semibold mb-4">Step 1: Personal Info</h3>
            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              className="w-full p-2 mb-3 bg-[#1C2636] text-white border border-indigo-500 rounded focus:ring-2 focus:ring-indigo-400"
            />
            <input
              type="email"
              name="email"
              placeholder="Email"
              value={formData.email}
              onChange={handleChange}
              className="w-full p-2 mb-3 bg-[#1C2636] text-white border border-indigo-500 rounded focus:ring-2 focus:ring-indigo-400"
            />
            <input
              type="tel"
              name="phone"
              placeholder="Phone"
              value={formData.phone}
              onChange={handleChange}
              className="w-full p-2 mb-3 bg-[#1C2636] text-white border border-indigo-500 rounded focus:ring-2 focus:ring-indigo-400"
            />
            <div className="flex justify-end">
              <button
                onClick={() => setStep(2)}
                className="px-5 py-2 bg-blue-600 hover:bg-blue-500 transition-all duration-300 rounded-lg"
              >
                Next →
              </button>
            </div>
          </>
        )}

        {/* Step 2 - Complaint Details */}
        {step === 2 && (
          <>
            <h3 className="text-lg font-semibold mb-4">Step 2: Complaint Details</h3>
            <select
              name="department"
              value={formData.department}
              onChange={handleChange}
              className="w-full p-2 mb-3 bg-[#1C2636] text-white border border-indigo-500 rounded focus:ring-2 focus:ring-indigo-400"
            >
              <option value="">Select Department</option>
              <option value="Electricity">Electricity</option>
              <option value="Water Supply">Water Supply</option>
              <option value="Public Works">Public Works</option>
              <option value="Sanitation">Sanitation</option>
              <option value="Healthcare">Healthcare</option>
              <option value="Other">Other</option>
            </select>

            <input
              type="text"
              name="title"
              placeholder="Complaint Title"
              value={formData.title}
              onChange={handleChange}
              className="w-full p-2 mb-3 bg-[#1C2636] text-white border border-indigo-500 rounded focus:ring-2 focus:ring-indigo-400"
            />

            <textarea
              name="description"
              placeholder="Describe your complaint"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              className="w-full p-2 mb-3 bg-[#1C2636] text-white border border-indigo-500 rounded focus:ring-2 focus:ring-indigo-400"
            />

            <input
              type="file"
              onChange={(e) => setImageFile(e.target.files?.[0] || null)}
              className="mb-3 text-sm"
            />

            <button
              onClick={handleLocation}
              className="bg-gray-700 hover:bg-gray-600 transition-all duration-300 px-3 py-2 rounded mb-3"
            >
              📍 Get My Location
            </button>

            {location && (
              <p className="text-sm text-green-400 mb-3">
                Location: {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}
              </p>
            )}

            <div className="flex justify-between">
              <button
                onClick={() => setStep(1)}
                className="px-4 py-2 bg-gray-500 hover:bg-gray-400 transition-all duration-300 rounded-lg"
              >
                ← Back
              </button>
              <button
                onClick={() => setStep(3)}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-500 transition-all duration-300 rounded-lg"
              >
                Next →
              </button>
            </div>
          </>
        )}

        {/* Step 3 - Review & Submit */}
        {step === 3 && (
          <>
            <h3 className="text-lg font-semibold mb-4">Step 3: Review & Submit</h3>
            <ul className="mb-4 space-y-2 text-gray-200">
              <li><strong>Name:</strong> {formData.name}</li>
              <li><strong>Email:</strong> {formData.email}</li>
              <li><strong>Phone:</strong> {formData.phone}</li>
              <li><strong>Department:</strong> {formData.department}</li>
              <li><strong>Title:</strong> {formData.title}</li>
              <li><strong>Description:</strong> {formData.description}</li>
              {location && <li><strong>Location:</strong> {location.latitude.toFixed(4)}, {location.longitude.toFixed(4)}</li>}
              {imageFile && <li><strong>Image:</strong> {imageFile.name}</li>}
            </ul>

            <div className="flex justify-between">
              <button
                onClick={() => setStep(2)}
                className="px-4 py-2 bg-gray-500 hover:bg-gray-400 transition-all duration-300 rounded-lg"
              >
                ← Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={submitting}
                className="px-4 py-2 bg-green-600 hover:bg-green-500 transition-all duration-300 rounded-lg"
              >
                {submitting ? "Submitting..." : "Submit Complaint"}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
    </div>
  )
}