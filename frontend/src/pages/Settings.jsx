import { useState } from "react";

function Settings() {

  const [mfa, setMfa] = useState(
    localStorage.getItem("mfa") !== "false"
  );

  const [monitoring, setMonitoring] = useState(
    localStorage.getItem("monitoring") !== "false"
  );

  const [qpc, setQpc] = useState(
    localStorage.getItem("qpc") !== "false"
  );


  const toggleMFA = () => {
    const newValue = !mfa;

    setMfa(newValue);

    localStorage.setItem("mfa", newValue);
  };


  const toggleMonitoring = () => {
    const newValue = !monitoring;

    setMonitoring(newValue);

    localStorage.setItem("monitoring", newValue);
  };


  const toggleQPC = () => {
    const newValue = !qpc;

    setQpc(newValue);

    localStorage.setItem("qpc", newValue);
  };


  return (

    <div className="bg-slate-900 min-h-screen text-white p-8">

      <h1 className="text-4xl font-bold text-cyan-400 mb-8">
        Security Settings
      </h1>


      <div className="bg-slate-800 rounded-xl p-6 space-y-6">


        {/* MFA */}

        <div className="flex justify-between items-center">

          <div>

            <h2 className="text-lg">
              Multi-Factor Authentication
            </h2>

            <p className="text-gray-400 text-sm">
              Add an extra layer of account security
            </p>

          </div>


          <button
            onClick={toggleMFA}
            className={`px-5 py-2 rounded font-bold ${
              mfa
                ? "bg-green-500"
                : "bg-red-500"
            }`}
          >

            {mfa ? "Enabled" : "Disabled"}

          </button>

        </div>


        {/* Monitoring */}

        <div className="flex justify-between items-center">

          <div>

            <h2 className="text-lg">
              Real-Time Threat Monitoring
            </h2>

            <p className="text-gray-400 text-sm">
              Monitor suspicious activities continuously
            </p>

          </div>


          <button
            onClick={toggleMonitoring}
            className={`px-5 py-2 rounded font-bold ${
              monitoring
                ? "bg-green-500"
                : "bg-red-500"
            }`}
          >

            {monitoring ? "Active" : "Inactive"}

          </button>

        </div>


        {/* QPC */}

        <div className="flex justify-between items-center">

          <div>

            <h2 className="text-lg">
              Quantum-Safe Security
            </h2>

            <p className="text-gray-400 text-sm">
              Protect sensitive security artefacts
            </p>

          </div>


          <button
            onClick={toggleQPC}
            className={`px-5 py-2 rounded font-bold ${
              qpc
                ? "bg-cyan-500"
                : "bg-red-500"
            }`}
          >

            {qpc ? "Enabled" : "Disabled"}

          </button>

        </div>


      </div>

    </div>

  );
}

export default Settings;