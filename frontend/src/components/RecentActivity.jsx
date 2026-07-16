function RecentActivity() {

  const activities = [
    {
      user: "John Smith",
      action: "Downloaded 500 Files",
      risk: "High",
      color: "text-red-500",
    },
    {
      user: "Emily",
      action: "Accessed HR Records",
      risk: "Medium",
      color: "text-yellow-400",
    },
    {
      user: "Michael",
      action: "VPN Login at Midnight",
      risk: "High",
      color: "text-red-500",
    },
    {
      user: "Sophia",
      action: "Password Changed",
      risk: "Low",
      color: "text-green-400",
    },
  ];

  return (
    <div className="bg-slate-800 rounded-xl p-6 mt-8">
      <h2 className="text-2xl text-cyan-400 font-bold mb-4">
        Recent Insider Activities
      </h2>

      <table className="w-full text-left text-white">
        <thead>
          <tr className="border-b border-slate-600">
            <th className="p-3">User</th>
            <th className="p-3">Activity</th>
            <th className="p-3">Risk</th>
          </tr>
        </thead>

        <tbody>
          {activities.map((item, index) => (
            <tr key={index} className="border-b border-slate-700">
              <td className="p-3">{item.user}</td>
              <td className="p-3">{item.action}</td>
              <td className={`p-3 font-bold ${item.color}`}>
                {item.risk}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default RecentActivity;