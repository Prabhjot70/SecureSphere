function RiskAnalytics() {
  return (
    <div className="bg-slate-900 min-h-screen text-white p-8">

      <h1 className="text-4xl font-bold text-cyan-400 mb-8">
        Risk Analytics
      </h1>

      <div className="grid grid-cols-3 gap-6">

        <div className="bg-slate-800 rounded-xl p-6">
          <h2 className="text-gray-300">
            Overall Risk Score
          </h2>

          <p className="text-6xl text-red-500 font-bold mt-4">
            72%
          </p>
        </div>

        <div className="bg-slate-800 rounded-xl p-6">
          <h2 className="text-gray-300">
            High Risk Users
          </h2>

          <p className="text-6xl text-yellow-400 font-bold mt-4">
            08
          </p>
        </div>

        <div className="bg-slate-800 rounded-xl p-6">
          <h2 className="text-gray-300">
            Security Status
          </h2>

          <p className="text-3xl text-green-400 font-bold mt-6">
            Monitoring
          </p>
        </div>

      </div>

    </div>
  );
}

export default RiskAnalytics;
