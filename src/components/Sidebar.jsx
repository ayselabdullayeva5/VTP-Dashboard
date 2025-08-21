import { NavLink } from "react-router-dom";

const links = [
  { to: "/dashboard", label: "📊 Dashboard" },
  { to: "/members", label: "👥 İştirakçılar" },
  { to: "/events", label: "📅 Görüşlər" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-gray-900 shadow-lg p-5 flex flex-col text-white rounded-xl m-3">
      <h2 className="text-2xl font-bold mb-6">Menyu</h2>
      <nav className="flex flex-col gap-2">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            className={({ isActive }) =>
              `p-2 rounded ${isActive ? "bg-blue-500 text-white" : "hover:bg-gray-200 hover:text-black"}`
            }
          >
            {link.label}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
