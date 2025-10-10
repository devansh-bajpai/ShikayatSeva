import { useState, useEffect, FormEvent } from "react";
import {
  collection,
  addDoc,
  query,
  where,
  onSnapshot,
  getDocs,
  Timestamp,
} from "firebase/firestore";
import { db, auth } from "../firebase";
import { onAuthStateChanged, User } from "firebase/auth";

interface Review {
  id?: string;
  complaintId: string;
  userId: string;
  name: string;
  dept: string;
  text: string;
  rating: number;
  createdAt?: Date;
}

interface Complaint {
  id: string;
  title: string;
  dept: string;
}

export default function Testimonials() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [complaints, setComplaints] = useState<Complaint[]>([]);
  const [newReview, setNewReview] = useState<Omit<Review, "id" | "userId">>({
    name: "",
    dept: "",
    text: "",
    rating: 0,
    complaintId: "",
  });
  const [user, setUser] = useState<User | null>(null);
  const [message, setMessage] = useState("");

  const departments = [
    "Water Supply",
    "Electricity",
    "Sanitation",
    "Healthcare",
    "Road & Transport",
    "Education",
    "Public Safety",
    "Environment",
    "Housing",
    "Others",
  ];

  // ✅ Track logged-in user
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
    return () => unsubscribe();
  }, []);

  // ✅ Real-time Fetch of Reviews
  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "reviews"), (snapshot) => {
      const data = snapshot.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() } as Review)
      );
      setReviews(data);
    });
    return () => unsubscribe();
  }, []);

  // ✅ Fetch user's complaints for dropdown
  useEffect(() => {
    const fetchComplaints = async () => {
      if (!user) return;
      const q = query(collection(db, "complaints"), where("userId", "==", user.uid));
      const snapshot = await getDocs(q);
      const data = snapshot.docs.map(
        (doc) => ({ id: doc.id, ...doc.data() } as Complaint)
      );
      setComplaints(data);
    };
    fetchComplaints();
  }, [user]);

  // ✅ Submit Review
  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setMessage("");

    if (
      !newReview.name ||
      !newReview.text ||
      newReview.rating === 0 ||
      !newReview.dept ||
      !newReview.complaintId
    ) {
      setMessage("⚠️ Please fill all fields before submitting.");
      return;
    }

    if (!user) {
      setMessage("⚠️ You must be logged in to submit a review.");
      return;
    }

    try {
      // Check if user already reviewed this complaint
      const reviewQuery = query(
        collection(db, "reviews"),
        where("userId", "==", user.uid),
        where("complaintId", "==", newReview.complaintId)
      );
      const existing = await getDocs(reviewQuery);
      if (!existing.empty) {
        setMessage("❌ You have already reviewed this complaint.");
        return;
      }

      // Add review
      await addDoc(collection(db, "reviews"), {
        ...newReview,
        userId: user.uid,
        createdAt: Timestamp.now(),
      });

      setNewReview({
        name: "",
        dept: "",
        text: "",
        rating: 0,
        complaintId: "",
      });

      setMessage("✅ Review submitted successfully!");
    } catch (err) {
      console.error("Error adding review:", err);
      setMessage("⚠️ Something went wrong. Try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-slate-900 to-black text-white p-6 sm:p-10">
      <h2 className="text-4xl font-bold mb-10 text-center bg-clip-text text-transparent bg-gradient-to-r from-green-400 to-cyan-400">
        Citizen Reviews & Feedback
      </h2>

      <div className="grid gap-8 md:grid-cols-2">
        {reviews.length > 0 ? (
          reviews.map((r) => (
            <div
              key={r.id}
              className="bg-gray-800/80 border border-gray-700 p-6 rounded-2xl shadow-md hover:shadow-lg transition-all duration-300"
            >
              <p className="italic text-gray-300 mb-3">“{r.text}”</p>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h4 className="font-semibold text-white">{r.name}</h4>
                  <p className="text-sm text-gray-400">{r.dept}</p>
                  {/* <p className="text-xs text-gray-500">
                    Complaint ID: {r.complaintId}
                  </p> */}
                </div>
                <div className="text-yellow-400 mt-2 sm:mt-0 text-lg">
                  {"★".repeat(r.rating)}{"☆".repeat(5 - r.rating)}
                </div>
              </div>
            </div>
          ))
        ) : (
          <p className="text-center text-gray-400 col-span-2">
            No reviews yet.
          </p>
        )}
      </div>

      {/* Divider */}
      <div className="my-10 border-t border-gray-700"></div>

      {/* Review Form */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800/80 p-8 rounded-2xl shadow-lg max-w-xl mx-auto border border-gray-700"
      >
        <h3 className="text-2xl font-semibold mb-6 text-center text-green-400">
          Leave a Review for Your Complaint
        </h3>

        <div className="space-y-4">
          <input
            type="text"
            placeholder="Your Name"
            value={newReview.name}
            onChange={(e) =>
              setNewReview({ ...newReview, name: e.target.value })
            }
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-green-400 outline-none"
            required
          />

          {/* Department Dropdown */}
          <select
            value={newReview.dept}
            onChange={(e) =>
              setNewReview({ ...newReview, dept: e.target.value })
            }
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-gray-300 focus:ring-2 focus:ring-green-400 outline-none"
            required
          >
            <option value="">Select Department</option>
            {departments.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>

          {/* Complaint Dropdown */}
          <select
            value={newReview.complaintId}
            onChange={(e) =>
              setNewReview({ ...newReview, complaintId: e.target.value })
            }
            className="w-full p-3 rounded-lg bg-gray-900 border border-gray-700 text-gray-300 focus:ring-2 focus:ring-green-400 outline-none"
            required
          >
            <option value="">Select Complaint</option>
            {complaints.length > 0 ? (
              complaints.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.title || `Complaint ID: ${c.id}`}
                </option>
              ))
            ) : (
              <option disabled>No complaints found</option>
            )}
          </select>

          {/* Review Text */}
          <textarea
            placeholder="Write your experience..."
            value={newReview.text}
            onChange={(e) =>
              setNewReview({ ...newReview, text: e.target.value })
            }
            className="w-full p-3 h-28 rounded-lg bg-gray-900 border border-gray-700 focus:ring-2 focus:ring-green-400 outline-none resize-none"
            required
          />

          {/* Rating */}
          <div className="flex justify-center gap-2 mb-3">
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setNewReview({ ...newReview, rating: num })}
                className={`text-3xl ${
                  num <= newReview.rating ? "text-yellow-400" : "text-gray-600"
                }`}
              >
                ★
              </button>
            ))}
          </div>

          {message && (
            <p className="text-center text-sm text-green-400">{message}</p>
          )}

          <button
            type="submit"
            className="w-full bg-green-600 text-white font-semibold py-2.5 rounded-lg hover:bg-green-700"
          >
            Submit Review
          </button>
        </div>
      </form>
    </div>
  );
}
