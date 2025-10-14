import { useState } from "react";
import { X, Menu, User, Package } from "lucide-react";
import { Link, useLocation } from "react-router-dom";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(true);
  const location = useLocation();

  const links = [
    { to: "/dashboard/user", label: "User", icon: <User size={18} /> },
    { to: "/dashboard/product", label: "Product", icon: <Package size={18} /> },
  ];

  return (
    <aside
      className={`${
        isOpen ? "w-64" : "w-20"
      } bg-white border-r border-gray-200 flex flex-col transition-all duration-300 ease-in-out`}
    >
      {/* Sidebar Header */}
      <div className="flex items-center justify-between p-5 border-b border-gray-200">
        {isOpen && (
          <h2 className="text-lg font-semibold text-gray-700 tracking-wide">
            Dashboard
          </h2>
        )}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="text-gray-500 hover:text-gray-700 transition-colors"
        >
          {isOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex flex-col mt-6 px-2">
        {links.map(({ to, label, icon }) => {
          const isActive = location.pathname === to;
          return (
            <Link
              key={to}
              to={to}
              className={`flex items-center gap-4 px-4 py-2.5 rounded-lg mb-2 transition-all ${
                isActive
                  ? "bg-indigo-50 text-indigo-600 font-medium"
                  : "text-gray-600 hover:bg-gray-100 hover:text-gray-800"
              }`}
            >
              <div className="flex-shrink-0">{icon}</div>
              {isOpen && <span>{label}</span>}
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
