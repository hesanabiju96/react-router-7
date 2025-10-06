import { Outlet, NavLink } from "react-router";

export default function Dashboard() {
  return (
    <div className="flex flex-col items-center min-h-[60vh] gap-6 p-8 bg-gradient-to-br from-sky-50 to-blue-100 rounded-xl shadow-lg">
      <h2 className="text-3xl font-bold text-blue-700 mb-2">Dashboard</h2>
      <nav className="flex gap-4 mb-4">
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "px-4 py-2 rounded bg-blue-600 text-white"
              : "px-4 py-2 rounded bg-blue-200 text-blue-800 hover:bg-blue-300 transition"
          }
          to="/dashboard/stats"
        >
          Stats
        </NavLink>
        <NavLink
          className={({ isActive }) =>
            isActive
              ? "px-4 py-2 rounded bg-indigo-600 text-white"
              : "px-4 py-2 rounded bg-indigo-200 text-indigo-800 hover:bg-indigo-300 transition"
          }
          to="/dashboard/settings"
        >
          Settings
        </NavLink>
      </nav>
      <Outlet />
    </div>
  );
}
