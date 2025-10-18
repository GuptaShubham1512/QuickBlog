import React, { useState, useEffect } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  PieChart,
  Pie,
  Cell,
  Legend,
} from "recharts";
import {
  Activity,
  AlertTriangle,
  Database,
  Bell,
  Moon,
  Sun,
  Trash2,
} from "lucide-react";

// ✅ Dummy alerts (20 total)
const allAlerts = Array.from({ length: 20 }, (_, i) => ({
  id: i + 1,
  type:
    i % 3 === 0 ? "Rockfall" : i % 3 === 1 ? "Gas Leak" : "Vibration Spike",
  severity: i % 3 === 0 ? "High" : i % 3 === 1 ? "Medium" : "Low",
  time: `${10 + (i % 12)}:${
    i % 60 < 10 ? "0" + (i % 60) : i % 60
  } ${i % 24 < 12 ? "AM" : "PM"}`,
}));

// ✅ Alerts trend chart data
const alertsTrend = [
  { time: "10:00", alerts: 10 },
  { time: "11:00", alerts: 25 },
  { time: "12:00", alerts: 20 },
  { time: "01:00", alerts: 30 },
  { time: "02:00", alerts: 15 },
];

// ✅ Pie chart danger data
const dangerData = [
  { name: "Low", value: 50 },
  { name: "Medium", value: 30 },
  { name: "High", value: 20 },
];
const COLORS = ["#22c55e", "#facc15", "#ef4444"];

// ✅ Stats Card
function StatsCard({ title, value, icon: Icon, color }) {
  return (
    <div className="p-5 rounded-2xl shadow-md bg-white dark:bg-gray-800 flex items-center gap-4">
      <Icon className={`w-10 h-10 ${color}`} />
      <div>
        <h4 className="text-gray-500 dark:text-gray-400">{title}</h4>
        <p className="text-2xl font-bold text-gray-800 dark:text-gray-100">
          {value}
        </p>
      </div>
    </div>
  );
}

// ✅ Main Dashboard Component
export default function MiningDashboard() {
  const [darkMode, setDarkMode] = useState(false);
  const [liveSignal, setLiveSignal] = useState("Active");
  const [recentAlerts, setRecentAlerts] = useState([]);
  const [alertIndex, setAlertIndex] = useState(0);

  // Fake live signal updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLiveSignal(Math.random() > 0.2 ? "Active" : "Inactive");
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  // ✅ Add alerts one by one every 2s
  useEffect(() => {
    if (alertIndex < allAlerts.length) {
      const timer = setTimeout(() => {
        setRecentAlerts((prev) => [allAlerts[alertIndex], ...prev]);
        setAlertIndex((prev) => prev + 1);
      }, 2000);
      return () => clearTimeout(timer);
    }
  }, [alertIndex]);

  // Delete alert manually
  const deleteAlert = (id) => {
    setRecentAlerts((prev) => prev.filter((a) => a.id !== id));
  };

  return (
    <div className={`${darkMode ? "dark" : ""}`}>
      <div className="min-h-screen bg-gray-100 dark:bg-gray-900 transition-colors">
        {/* Navbar */}
        <header className="flex justify-between items-center p-4 bg-white dark:bg-gray-800 shadow-md">
          <h1 className="text-xl font-bold text-gray-800 dark:text-gray-100">
            ⛏️ Mining Pit Dashboard
          </h1>
          <div className="flex items-center gap-4">
            <Bell className="text-gray-600 dark:text-gray-300" />
            <button onClick={() => setDarkMode(!darkMode)}>
              {darkMode ? (
                <Sun className="text-yellow-400" />
              ) : (
                <Moon className="text-gray-700" />
              )}
            </button>
          </div>
        </header>

        {/* Main Grid */}
        <main className="p-6 grid grid-cols-12 gap-6">
          {/* Stats */}
          <div className="col-span-12 grid grid-cols-4 gap-6">
            <StatsCard
              title="Total Alerts"
              value={recentAlerts.length}
              icon={Database}
              color="text-blue-500"
            />
            <StatsCard
              title="Danger Alerts"
              value={recentAlerts.filter((a) => a.severity === "High").length}
              icon={AlertTriangle}
              color="text-red-500"
            />
            <StatsCard
              title="Live Signal"
              value={liveSignal}
              icon={Activity}
              color={
                liveSignal === "Active" ? "text-green-500" : "text-red-500"
              }
            />
            <StatsCard
              title="Active Sensors"
              value="15"
              icon={Activity}
              color="text-purple-500"
            />
          </div>

          {/* Charts */}
          <div className="col-span-7 bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-md">
            <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">
              Alerts Over Time
            </h2>
            <LineChart width={600} height={250} data={alertsTrend}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="time" />
              <YAxis />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="alerts"
                stroke="#2563eb"
                strokeWidth={3}
              />
            </LineChart>
          </div>

          <div className="col-span-5 bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-md">
            <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">
              Danger Levels
            </h2>
            <PieChart width={400} height={250}>
              <Pie
                data={dangerData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={90}
              >
                {dangerData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </div>

          {/* ✅ Live Alerts Feed */}
          <div className="col-span-12 bg-white dark:bg-gray-800 p-5 rounded-2xl shadow-md">
            <h2 className="text-lg font-semibold mb-4 text-gray-700 dark:text-gray-200">
              🚨 Live Alerts Feed
            </h2>
            <div className="space-y-2 max-h-[400px] overflow-y-auto">
              {recentAlerts.map((a) => (
                <div
                  key={a.id}
                  className={`p-3 rounded-lg shadow flex justify-between items-center ${
                    a.severity === "High"
                      ? "bg-red-600 text-white"
                      : a.severity === "Medium"
                      ? "bg-yellow-400 text-black"
                      : "bg-green-600 text-white"
                  }`}
                >
                  <span>
                    #{a.id} – {a.type} ({a.time})
                  </span>
                  <div className="flex items-center gap-3">
                    <span className="font-bold">{a.severity}</span>
                    <button
                      onClick={() => deleteAlert(a.id)}
                      className="flex items-center gap-1 text-sm text-red-200 hover:text-red-900"
                    >
                      <Trash2 size={16} /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
