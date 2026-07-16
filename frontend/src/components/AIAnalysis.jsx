import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

import RiskPieChart from "./RiskPieChart";

const data = [
  { day: "Mon", risk: 20 },
  { day: "Tue", risk: 35 },
  { day: "Wed", risk: 28 },
  { day: "Thu", risk: 55 },
  { day: "Fri", risk: 40 },
  { day: "Sat", risk: 70 },
  { day: "Sun", risk: 50 },
];

function AIAnalysis() {
  return (
    <div className="grid grid-cols-2 gap-6 mt-8">

      {/* Left Side */}
      <div className="bg-slate-800 rounded-xl p-6">

        <h2 className="text-cyan-400 text-2xl mb-5">
          AI Risk Analysis
        </h2>

        <div className="text-center">
          <div className="text-7xl font-bold text-red-500">
            82
          </div>

          <p className="text-gray-300 mt-2">
            Overall Threat Score
          </p>
        </div>

        <div className="mt-6" style={{ width: "100%", height: "250px" }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data}>
              <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
              <XAxis dataKey="day" stroke="#ffffff" />
              <YAxis stroke="#ffffff" />
              <Tooltip />
              <Line
                type="monotone"
                dataKey="risk"
                stroke="#06b6d4"
                strokeWidth={3}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

      </div>

      {/* Right Side */}
      <div className="bg-slate-800 rounded-xl p-6">

        <h2 className="text-cyan-400 text-2xl mb-5">
          AI Recommendation
        </h2>

        <ul className="space-y-4 text-gray-300 mb-6">
          <li>✅ Monitor privileged accounts continuously.</li>
          <li>⚠ Disable suspicious user sessions.</li>
          <li>🔒 Enable Multi-Factor Authentication.</li>
          <li>🛡 Rotate administrator credentials.</li>
          <li>📁 Restrict mass file downloads.</li>
        </ul>

        <RiskPieChart />

      </div>

    </div>
  );
}

export default AIAnalysis;