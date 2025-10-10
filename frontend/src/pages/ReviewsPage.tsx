import React, { useEffect, useState, useMemo } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import GaugeChart from "react-gauge-chart";
import { db } from "../firebase";
import {
  collection,
  addDoc,
  onSnapshot,
  query,
  orderBy,
} from "firebase/firestore";

type Review = {
  id: string;
  department: string;
  rating: number;
  comment?: string;
  createdAt: number;
};

type AvgData = {
  department: string;
  avgRating: number;
};

const Departments = ["Electricity", "Water", "Transport", "Healthcare", "Other"];
const COLORS = ["#6366F1", "#10B981", "#F59E0B", "#EF4444", "#6B7280"];

export default function ReviewsDashboard() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [avgData, setAvgData] = useState<AvgData[]>([]);
  const [formDept, setFormDept] = useState<string>(Departments[0]);
  const [formRating, setFormRating] = useState<number>(5);
  const [formComment, setFormComment] = useState<string>("");

  useEffect(() => {
    const colRef = collection(db, "reviews");
    const q = query(colRef, orderBy("createdAt", "desc"));
    const unsubscribe = onSnapshot(q, (snapshot) => {
      const arr: Review[] = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...(doc.data() as any),
      }));
      setReviews(arr);
    });
    return () => unsubscribe();
  }, []);

  useEffect(() => {
    const sums: Record<string, { total: number; count: number }> = {};
    Departments.forEach((d) => (sums[d] = { total: 0, count: 0 }));

    reviews.forEach((r) => {
      if (sums[r.department]) {
        sums[r.department].total += r.rating;
        sums[r.department].count += 1;
      }
    });

    const arr: AvgData[] = Departments.map((d) => {
      const { total, count } = sums[d];
      return {
        department: d,
        avgRating: count > 0 ? parseFloat((total / count).toFixed(2)) : 0,
      };
    });
    setAvgData(arr);
  }, [reviews]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await addDoc(collection(db, "reviews"), {
        department: formDept,
        rating: formRating,
        comment: formComment,
        createdAt: Date.now(),
      });
      setFormComment("");
      setFormRating(5);
      setFormDept(Departments[0]);
    } catch (err) {
      console.error("Error submitting review:", err);
    }
  };

  const overallAvg = useMemo(() => {
    return reviews.length > 0
      ? parseFloat(
          (
            reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length
          ).toFixed(2)
        )
      : 0;
  }, [reviews]);

  const departmentDistribution = useMemo(() => {
    return Departments.map((dept) => ({
      name: dept,
      value: reviews.filter((r) => r.department === dept).length,
    }));
  }, [reviews]);

  const ratingBuckets = useMemo(() => {
    return [1, 2, 3, 4, 5].map((rating) => ({
      rating,
      count: reviews.filter((r) => Math.round(r.rating) === rating).length,
    }));
  }, [reviews]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-indigo-800 to-gray-900 text-white py-10 px-4">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-8">
          Citizen Service Dashboard
        </h2>

        {/* Analytics Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {/* Donut Chart */}
          <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
            <h4 className="text-lg font-semibold mb-2">Review Distribution</h4>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={departmentDistribution}
                  dataKey="value"
                  nameKey="name"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label
                >
                  {departmentDistribution.map((_, index) => (
                    <Cell
                      key={`cell-${index}`}
                      fill={COLORS[index % COLORS.length]}
                    />
                  ))}
                </Pie>
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Gauge Chart */}
          <div className="bg-gray-800 p-4 rounded-lg shadow-lg flex flex-col items-center justify-center">
            <h4 className="text-lg font-semibold mb-2">
              Overall Average Rating
            </h4>
            <GaugeChart
              id="gauge-chart"
              nrOfLevels={20}
              percent={overallAvg / 5}
              textColor="#fff"
              needleColor="#6366F1"
              colors={["#EF4444", "#F59E0B", "#10B981"]}
              formatTextValue={(value: string) => `${(parseFloat(value) * 5).toFixed(1)}`}

            />
          </div>

          {/* Histogram */}
          <div className="bg-gray-800 p-4 rounded-lg shadow-lg">
            <h4 className="text-lg font-semibold mb-2">Rating Frequency</h4>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={ratingBuckets}>
                <CartesianGrid strokeDasharray="3 3" stroke="#444" />
                <XAxis dataKey="rating" stroke="#ccc" />
                <YAxis stroke="#ccc" />
                <Tooltip
                  wrapperStyle={{ backgroundColor: "#333", border: "none" }}
                  contentStyle={{ color: "#fff" }}
                />
                <Bar dataKey="count" fill="#10B981" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Average Ratings by Department */}
        <div className="bg-gray-800 rounded-lg shadow-lg p-6 mb-10">
          <h3 className="text-2xl font-semibold mb-4">
            Average Ratings by Department
          </h3>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={avgData} margin={{ top: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#444" />
              <XAxis dataKey="department" stroke="#ccc" />
              <YAxis domain={[0, 5]} stroke="#ccc" />
              <Tooltip
                wrapperStyle={{ backgroundColor: "#333", border: "none" }}
                contentStyle={{ color: "#fff" }}
              />
              <Bar
                dataKey="avgRating"
                fill="rgba(59, 130, 246, 0.8)"
                radius={[4, 4, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Submit Review Form */}
        <div className="bg-gray-800 rounded-lg shadow-lg p-6 mb-12">
          <h3 className="text-2xl font-semibold mb-4">Submit Your Review</h3>
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block mb-1 text-gray-400">Department</label>
              <select
                value={formDept}
                onChange={(e) => setFormDept(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded focus:ring-indigo-500 focus:border-indigo-500"
              >
                {Departments.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block mb-1 text-gray-400">Rating (1 to 5)</label>
              {/* ✅ FIXED: Removed duplicate className */}
              <input
                type="number"
                min={1}
                max={5}
                step={0.1}
                value={formRating}
                onChange={(e) => setFormRating(parseFloat(e.target.value))}
                className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded focus:ring-indigo-500 focus:border-indigo-500"
              />
            </div>

            <div>
              <label className="block mb-1 text-gray-400">
                Comment (optional)
              </label>
              <textarea
                value={formComment}
                onChange={(e) => setFormComment(e.target.value)}
                className="w-full px-4 py-2 bg-gray-900 border border-gray-700 rounded focus:ring-indigo-500 focus:border-indigo-500"
                rows={3}
              />
            </div>
            <button
              type="submit"
              className="bg-indigo-600 hover:bg-indigo-700 px-6 py-2 rounded font-semibold transition"
            >
              Submit Review
            </button>
          </form>
        </div>

        {/* List of Recent Reviews */}
        <div className="space-y-4 mb-12">
          <h3 className="text-2xl font-semibold mb-3">Recent Reviews</h3>
          {reviews.length === 0 && (
            <p className="text-gray-400">No reviews yet.</p>
          )}
          {reviews.map((r) => (
            <div
              key={r.id}
              className="bg-gray-800 rounded-lg shadow-md p-4 hover:bg-gray-700 transition"
            >
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">{r.department}</span>
                <span className="bg-indigo-600 px-2 py-1 rounded text-sm">
                  {r.rating.toFixed(1)}
                </span>
              </div>
              {r.comment && <p className="text-gray-300 mb-1">{r.comment}</p>}
              <p className="text-xs text-gray-500">
                {new Date(r.createdAt).toLocaleString()}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
