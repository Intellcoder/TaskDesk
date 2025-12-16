import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  AiOutlineHome,
  AiOutlineCalculator,
  AiOutlineFileText,
  AiOutlineUser,
  AiOutlineLogout,
  AiOutlineMenu,
} from "react-icons/ai";

type Props = {
  mobileOpen?: boolean;
  onClose?: () => void;
};

const SideBar = ({ mobileOpen = false, onClose }: Props) => {
  const [collapsed, setCollapsed] = useState(false);
  const location = useLocation();

  const navLinks = [
    {
      name: "Dashboard",
      icon: <AiOutlineHome size={20} />,
      path: "/dashboard",
    },
    {
      name: "Calculate Tax",
      icon: <AiOutlineCalculator size={20} />,
      path: "/calculate",
    },
    {
      name: "Receipts",
      icon: <AiOutlineFileText size={20} />,
      path: "/receipt",
    },
    { name: "Profile", icon: <AiOutlineUser size={20} />, path: "/profile" },
  ];

  return (
    <aside
      className={`bg-blue-600 text-white h-screen flex flex-col justify-between shadow-lg transition-all duration-300
        ${collapsed ? "w-20" : "w-64"}
        ${
          mobileOpen
            ? "fixed inset-0 z-50 md:relative md:translate-x-0"
            : "hidden md:flex"
        }
      `}
    >
      {/* Top: Logo & Toggle */}
      <div className="flex items-center justify-between p-4 border-b border-blue-500">
        {!collapsed && <h1 className="text-2xl font-bold">TaskDesk</h1>}
        <button
          onClick={() => {
            if (onClose) onClose(); // close mobile sidebar
            else setCollapsed(!collapsed); // toggle collapse on desktop
          }}
          className="p-2 rounded hover:bg-blue-500 transition"
        >
          <AiOutlineMenu size={20} />
        </button>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 px-2 py-4">
        <ul className="space-y-2">
          {navLinks.map((link) => (
            <li key={link.name} className="relative group">
              <Link
                to={link.path}
                onClick={onClose} // close mobile sidebar when link clicked
                className={`flex items-center gap-3 p-3 rounded-lg hover:bg-blue-500 transition ${
                  location.pathname === link.path
                    ? "bg-blue-500 font-semibold"
                    : ""
                }`}
              >
                {link.icon}
                {!collapsed && <span>{link.name}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout */}
      <div className="p-4 border-t border-blue-500">
        <button
          className="flex items-center gap-3 p-3 rounded-lg hover:bg-blue-500 transition w-full"
          onClick={onClose}
        >
          <AiOutlineLogout size={20} />
          {!collapsed && <span>Logout</span>}
        </button>
      </div>
    </aside>
  );
};

export default SideBar;
