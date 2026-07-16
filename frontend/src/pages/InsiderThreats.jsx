function InsiderThreats() {
  return (
    <div className="bg-slate-900 min-h-screen text-white p-8">

      <h1 className="text-4xl font-bold text-cyan-400 mb-8">
        Insider Threat Detection
      </h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-slate-800 p-6 rounded-xl">
          <h2 className="text-xl text-red-400">
            High Risk Activities
          </h2>
          <p className="text-4xl font-bold mt-4">
            08
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl">
          <h2 className="text-xl text-yellow-400">
            Suspicious Users
          </h2>
          <p className="text-4xl font-bold mt-4">
            05
          </p>
        </div>

        <div className="bg-slate-800 p-6 rounded-xl">
          <h2 className="text-xl text-green-400">
            Threats Blocked
          </h2>
          <p className="text-4xl font-bold mt-4">
            12
          </p>
        </div>

      </div>

      <div className="bg-slate-800 rounded-xl p-6 mt-8">

        <h2 className="text-2xl text-cyan-400 mb-5">
          Detected Insider Threats
        </h2>

        <ul className="space-y-4">

          <li>🔴 Raj Sharma - Downloaded 500 Files</li>

          <li>🟡 Priya Singh - Login at 2:30 AM</li>

          <li>🔴 Aman Verma - USB Device Connected</li>

        </ul>

      </div>

    </div>
  );
}

export default InsiderThreats;