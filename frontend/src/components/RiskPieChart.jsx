import {
  PieChart,
  Pie,
  Cell,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const data = [
  { name: "High Risk", value: 30 },
  { name: "Medium Risk", value: 45 },
  { name: "Low Risk", value: 25 },
];

const COLORS = ["#ef4444", "#facc15", "#22c55e"];

function RiskPieChart() {
  return (
    <div className="bg-slate-800 rounded-xl p-6 mt-8">

      <h2 className="text-2xl text-cyan-400 font-bold mb-5">
        Risk Distribution
      </h2>

      <div style={{ width: "100%", height: 300 }}>

        <ResponsiveContainer>

          <PieChart>

            <Pie
              data={data}
              cx="50%"
              cy="50%"
              outerRadius={100}
              dataKey="value"
              label
            >

              {data.map((entry, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index]}
                />
              ))}

            </Pie>

            <Tooltip />

          </PieChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}

export default RiskPieChart;