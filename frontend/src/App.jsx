
// import { useState } from "react";
// import { Routes, Route, Navigate } from "react-router-dom";

// import Dashboard from "./pages/Dashboard";
// import InsiderThreats from "./pages/InsiderThreats";
// import PrivilegedUsers from "./pages/PrivilegedUsers";
// import RiskAnalytics from "./pages/RiskAnalytics";
// import Reports from "./pages/Reports";
// import Settings from "./pages/Settings";

// function App() {
//   const [login, setLogin] = useState(false);

//   const [email, setEmail] = useState("");
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");

//   const handleLogin = (e) => {
//     e.preventDefault();

//     if (email.trim() === "" || password.trim() === "") {
//       setError("Please enter both email and password.");
//       return;
//     }

//     if (!email.includes("@")) {
//       setError("Please enter a valid email address.");
//       return;
//     }

//     if (
//       email === "admin@securesphere.com" &&
//       password === "admin123"
//     ) {
//       setError("");
//       setLogin(true);
//     } else {
//       setError("Invalid email or password.");
//     }
//   };

//   if (!login) {
//     return (
//       <div className="min-h-screen bg-slate-900 flex items-center justify-center">

//         <div className="bg-slate-800 p-10 rounded-xl shadow-2xl w-96">

//           <h1 className="text-4xl text-cyan-400 font-bold text-center">
//             SecureSphere
//           </h1>

//           <p className="text-gray-300 text-center mt-2">
//             AI Banking Security Operations Center
//           </p>

//           <form onSubmit={handleLogin}>

//             <div className="mt-8">

//               <label className="text-white">
//                 Email
//               </label>

//               <input
//                 type="email"
//                 value={email}
//                 onChange={(e) => setEmail(e.target.value)}
//                 className="w-full mt-2 p-3 rounded bg-slate-700 text-white"
//                 placeholder="Enter Email"
//               />

//             </div>

//             <div className="mt-5">

//               <label className="text-white">
//                 Password
//               </label>

//               <input
//                 type="password"
//                 value={password}
//                 onChange={(e) => setPassword(e.target.value)}
//                 className="w-full mt-2 p-3 rounded bg-slate-700 text-white"
//                 placeholder="Enter Password"
//               />

//             </div>

//             {error && (
//               <p className="text-red-400 text-sm mt-4 text-center">
//                 {error}
//               </p>
//             )}

//             <button
//               type="submit"
//               className="w-full mt-8 bg-cyan-500 hover:bg-cyan-600 text-white p-3 rounded font-bold"
//             >
//               Login
//             </button>

//           </form>

//         </div>

//       </div>
//     );
//   }

//   return (
//     <Routes>

//       <Route path="/" element={<Dashboard />} />

//       <Route
//         path="/insider-threats"
//         element={<InsiderThreats />}
//       />

//       <Route
//         path="/privileged-users"
//         element={<PrivilegedUsers />}
//       />

//       <Route
//         path="/risk-analytics"
//         element={<RiskAnalytics />}
//       />

//       <Route
//         path="/reports"
//         element={<Reports />}
//       />

//       <Route
//         path="/settings"
//         element={<Settings />}
//       />

//       <Route
//         path="*"
//         element={<Navigate to="/" />}
//       />

//     </Routes>
//   );
// }

// export default App;

import { useState } from "react";
import { Routes, Route, Navigate } from "react-router-dom";

import Sidebar from "./components/Sidebar";

import Dashboard from "./pages/Dashboard";
import InsiderThreats from "./pages/InsiderThreats";
import PrivilegedUsers from "./pages/PrivilegedUsers";
import RiskAnalytics from "./pages/RiskAnalytics";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";

function Layout({ children }) {
  return (
    <div className="flex bg-slate-900 min-h-screen">

      <Sidebar />

      <div className="flex-1">
        {children}
      </div>

    </div>
  );
}

function App() {

  const [login, setLogin] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = (e) => {

    e.preventDefault();

    if (email.trim() === "" || password.trim() === "") {
      setError("Please enter both email and password.");
      return;
    }

    if (!email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }

    if (
      email === "admin@securesphere.com" &&
      password === "admin123"
    ) {
      setError("");
      setLogin(true);
    } else {
      setError("Invalid email or password.");
    }

  };

  if (!login) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center">

        <div className="bg-slate-800 p-10 rounded-xl shadow-2xl w-96">

          <h1 className="text-4xl text-cyan-400 font-bold text-center">
            SecureSphere
          </h1>

          <p className="text-gray-300 text-center mt-2">
            AI Banking Security Operations Center
          </p>

          <form onSubmit={handleLogin}>

            <div className="mt-8">

              <label className="text-white">
                Email
              </label>

              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full mt-2 p-3 rounded bg-slate-700 text-white"
                placeholder="Enter Email"
              />

            </div>

            <div className="mt-5">

              <label className="text-white">
                Password
              </label>

              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mt-2 p-3 rounded bg-slate-700 text-white"
                placeholder="Enter Password"
              />

            </div>

            {error && (
              <p className="text-red-400 text-sm mt-4 text-center">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full mt-8 bg-cyan-500 hover:bg-cyan-600 text-white p-3 rounded font-bold"
            >
              Login
            </button>

          </form>

        </div>

      </div>
    );
  }

  return (
    <Routes>

      <Route
        path="/"
        element={
          <Layout>
            <Dashboard />
          </Layout>
        }
      />

      <Route
        path="/insider-threats"
        element={
          <Layout>
            <InsiderThreats />
          </Layout>
        }
      />

      <Route
        path="/privileged-users"
        element={
          <Layout>
            <PrivilegedUsers />
          </Layout>
        }
      />

      <Route
        path="/risk-analytics"
        element={
          <Layout>
            <RiskAnalytics />
          </Layout>
        }
      />

      <Route
        path="/reports"
        element={
          <Layout>
            <Reports />
          </Layout>
        }
      />

      <Route
        path="/settings"
        element={
          <Layout>
            <Settings />
          </Layout>
        }
      />

      <Route
        path="*"
        element={<Navigate to="/" />}
      />

    </Routes>
  );
}

export default App;