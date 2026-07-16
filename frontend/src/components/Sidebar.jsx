// function Sidebar() {
//   return (

//     <div className="w-64 bg-slate-800 h-screen p-6">

//       <h1 className="text-3xl font-bold text-cyan-400">
//         SecureSphere
//       </h1>

//       <ul className="mt-10 space-y-5">

//         <li className="text-white cursor-pointer hover:text-cyan-400">
//           Dashboard
//         </li>

//         <li className="text-white cursor-pointer hover:text-cyan-400">
//           Insider Threats
//         </li>

//         <li className="text-white cursor-pointer hover:text-cyan-400">
//           Privileged Users
//         </li>

//         <li className="text-white cursor-pointer hover:text-cyan-400">
//           Risk Analytics
//         </li>

//         <li className="text-white cursor-pointer hover:text-cyan-400">
//           Settings
//         </li>

//       </ul>

//     </div>

//   );
// }

// export default Sidebar;

import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-slate-800 h-screen p-6">

      <h1 className="text-3xl font-bold text-cyan-400">
        SecureSphere
      </h1>

      <ul className="mt-10 space-y-5">

        <li>
          <Link
            to="/"
            className="text-white cursor-pointer hover:text-cyan-400"
          >
            Dashboard
          </Link>
        </li>

        <li>
          <Link
            to="/insider-threats"
            className="text-white cursor-pointer hover:text-cyan-400"
          >
            Insider Threats
          </Link>
        </li>

        <li>
          <Link
            to="/privileged-users"
            className="text-white cursor-pointer hover:text-cyan-400"
          >
            Privileged Users
          </Link>
        </li>

        <li>
          <Link
            to="/risk-analytics"
            className="text-white cursor-pointer hover:text-cyan-400"
          >
            Risk Analytics
          </Link>
        </li>

        <li>
          <Link
            to="/reports"
            className="text-white cursor-pointer hover:text-cyan-400"
          >
            Reports
          </Link>
        </li>

        <li>
          <Link
            to="/settings"
            className="text-white cursor-pointer hover:text-cyan-400"
          >
            Settings
          </Link>
        </li>

      </ul>

    </div>
  );
}

export default Sidebar;