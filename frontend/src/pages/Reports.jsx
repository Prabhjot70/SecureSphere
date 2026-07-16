function Reports() {
  return (
    <div className="bg-slate-900 min-h-screen text-white p-8">

      <h1 className="text-4xl font-bold text-cyan-400 mb-8">
        Security Reports
      </h1>

      <div className="bg-slate-800 rounded-xl p-6">

        <h2 className="text-2xl text-cyan-400 mb-5">
          Generate Security Report
        </h2>

        <p className="text-gray-300 mb-6">
          Generate reports related to insider threats, privileged access,
          and security alerts.
        </p>

        <button className="bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-bold">
          Generate Report
        </button>

      </div>

    </div>
  );
}

export default Reports;
