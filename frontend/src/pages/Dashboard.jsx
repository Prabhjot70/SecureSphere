import { useEffect, useState } from "react";
import Sidebar from "../components/Sidebar";
import Card from "../components/Card";
import Alerts from "../components/Alerts";
import AIAnalysis from "../components/AIAnalysis";
import RecentActivity from "../components/RecentActivity";

function Dashboard() {
  const [dashboard, setDashboard] = useState({
    totalUsers: 0,
    riskAlerts: 0,
    privilegedUsers: 0,
    threatScore: 0,
  });

  useEffect(() => {
    fetch("http://localhost:5000/api/dashboard")
      .then((res) => res.json())
      .then((data) => setDashboard(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="flex bg-slate-900 min-h-screen">

      <Sidebar />

      <div className="flex-1 p-8">

        <h1 className="text-4xl font-bold text-cyan-400 mb-8">
          Security Dashboard
        </h1>

        {/* Dashboard Cards */}
        <div className="grid grid-cols-4 gap-6">

          <Card
            title="Total Users"
            value={dashboard.totalUsers}
            color="text-white"
          />

          <Card
            title="Risk Alerts"
            value={dashboard.riskAlerts}
            color="text-red-500"
          />

          <Card
            title="Privileged Users"
            value={dashboard.privilegedUsers}
            color="text-cyan-400"
          />

          <Card
            title="Threat Score"
            value={`${dashboard.threatScore}%`}
            color="text-yellow-400"
          />

        </div>

        {/* Live Threat Alerts */}
        <Alerts />

        {/* AI Risk Analysis + Pie Chart + Recommendations */}
        <AIAnalysis />

        {/* Recent Activities */}
        <RecentActivity />

        <Sidebar />

      </div>

    </div>
  );
}

export default Dashboard;