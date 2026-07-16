

import { useEffect, useState } from "react";

function Alerts() {

  const [alerts, setAlerts] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/alerts")
      .then((res) => res.json())
      .then((data) => setAlerts(data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div className="bg-slate-800 rounded-xl p-6 mt-8">

      <h2 className="text-2xl text-cyan-400 mb-5">
        Live Insider Threat Alerts
      </h2>

      <table className="w-full text-white">

        <thead>
          <tr className="text-gray-400">
            <th className="text-left pb-3">Employee</th>
            <th className="text-left pb-3">Activity</th>
            <th className="text-left pb-3">Risk</th>
            <th className="text-left pb-3">Status</th>
          </tr>
        </thead>

        <tbody>

          {alerts.map((item, index) => (

            <tr key={index} className="border-t border-slate-700">

              <td className="py-4">{item.employee}</td>

              <td>{item.activity}</td>

              <td>
                <span
                  className={
                    item.risk === "High"
                      ? "text-red-500 font-bold"
                      : item.risk === "Medium"
                      ? "text-yellow-400 font-bold"
                      : "text-green-400 font-bold"
                  }
                >
                  {item.risk}
                </span>
              </td>

              <td>{item.status}</td>

            </tr>

          ))}

        </tbody>

      </table>

    </div>
  );
}

export default Alerts;