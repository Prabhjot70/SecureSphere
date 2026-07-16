function PrivilegedUsers() {
  return (
    <div className="bg-slate-900 min-h-screen text-white p-8">

      <h1 className="text-4xl font-bold text-cyan-400 mb-8">
        Privileged Users
      </h1>

      <div className="bg-slate-800 rounded-xl p-6">

        <h2 className="text-2xl text-cyan-400 mb-5">
          Administrator Accounts
        </h2>

        <table className="w-full">

          <thead>
            <tr className="text-gray-400 border-b border-slate-600">
              <th className="text-left p-3">User</th>
              <th className="text-left p-3">Role</th>
              <th className="text-left p-3">Risk Level</th>
              <th className="text-left p-3">Status</th>
            </tr>
          </thead>

          <tbody>

            <tr className="border-b border-slate-700">
              <td className="p-3">Raj Sharma</td>
              <td>Administrator</td>
              <td className="text-red-500">High</td>
              <td className="text-green-400">Active</td>
            </tr>

            <tr className="border-b border-slate-700">
              <td className="p-3">Priya Singh</td>
              <td>System Admin</td>
              <td className="text-yellow-400">Medium</td>
              <td className="text-green-400">Active</td>
            </tr>

          </tbody>

        </table>

      </div>

    </div>
  );
}

export default PrivilegedUsers;