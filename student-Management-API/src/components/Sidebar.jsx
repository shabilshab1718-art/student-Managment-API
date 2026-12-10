
import { NavLink, useNavigate } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import { useStudents } from "../context/StudentContext";
import { useAuth } from "../context/AuthContext";

const menuItems = [
  { name: "Dashboard", path: "/", icon: "dashboard" },
  { name: "Students", path: "/students", icon: "users" },
  { name: "Attendance", path: "/attendance", icon: "clipboard" },
  { name: "Attendance History", path: "/history", icon: "history" },
  { name: "Settings", path: "/settings", icon: "settings" },
];

// Inline SVG Icons
function Icon({ name, size = 20 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    "aria-hidden": true,
  };

  switch (name) {
    case "dashboard":
      return (
        <svg {...common}>
          <rect x="3" y="3" width="7" height="9" rx="1" />
          <rect x="14" y="3" width="7" height="5" rx="1" />
          <rect x="14" y="12" width="7" height="9" rx="1" />
          <rect x="3" y="16" width="7" height="5" rx="1" />
        </svg>
      );

    case "users":
      return (
        <svg {...common}>
          <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
          <circle cx="10" cy="7" r="4" />
          <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
        </svg>
      );

    case "clipboard":
      return (
        <svg {...common}>
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <path d="M9 4.5V3h6v1.5M9 12h6M9 16h6" />
        </svg>
      );

    case "history":
      return (
        <svg {...common}>
          <path d="M3 12a9 9 0 1 0 3-6.7L3 8" />
          <path d="M3 3v5h5M12 7v5l3 2" />
        </svg>
      );

    case "settings":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="3" />
          <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.5.9l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.5-.9l-1.7.6-1.4-2.4 1.4-1.1a8 8 0 0 1 0-1.8l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.5-.9l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.5.9l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1 0 1.8Z" />
        </svg>
      );

    case "graduation":
      return (
        <svg {...common}>
          <path d="m2 10 10-5 10 5-10 5-10-5Z" />
          <path d="M6 12v5c3.5 3 8.5 3 12 0v-5M22 10v6" />
        </svg>
      );

    case "logout":
      return (
        <svg {...common}>
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <path d="M16 17l5-5-5-5" />
          <path d="M21 12H9" />
        </svg>
      );

    default:
      return null;
  }
}

export default function Sidebar() {
  const { isDark } = useTheme();
  const { settings = {} } = useStudents();

  // Authentication
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const instituteName = settings?.instituteName || "My Institute";

  // Logout function
  const handleLogout = () => {
    logout();
    navigate("/login", { replace: true });
  };

  return (
    <aside
      className={`fixed left-0 top-0 z-30 flex h-screen w-64 flex-col border-r border-white/10 p-5 text-white transition-all duration-300 ${
        isDark
          ? "bg-gradient-to-b from-[#241044] via-[#40145F] to-[#711B68]"
          : "bg-gradient-to-b from-[#6D28D9] via-[#9333EA] to-[#DB2777]"
      }`}
    >
      {/* Logo and Institute Name */}
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="rounded-xl border border-white/20 bg-white/20 p-3 text-white shadow-lg backdrop-blur-md">
          <Icon name="graduation" size={24} />
        </div>

        <div className="min-w-0">
          <h1 className="truncate text-lg font-bold tracking-tight text-white">
            StudentHub
          </h1>

          <p className="truncate text-xs text-white/70">
            {instituteName}
          </p>
        </div>
      </div>

      {/* Menu Heading */}
      <p className="mb-4 px-3 text-xs font-bold uppercase tracking-widest text-white/50">
        Menu
      </p>

      {/* Navigation */}
      <nav className="flex flex-col gap-2">
        {menuItems.map((item) => (
          <NavLink
            key={item.path}
            to={item.path}
            end={item.path === "/"}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                isActive
                  ? "border border-white/20 bg-white text-purple-700 shadow-lg shadow-black/10"
                  : "text-white/80 hover:bg-white/15 hover:text-white"
              }`
            }
          >
            <Icon name={item.icon} size={19} />
            <span>{item.name}</span>
          </NavLink>
        ))}
      </nav>

      {/* Bottom Section */}
      <div className="mt-auto space-y-3">

        {/* Student Management Information Card */}
        <div className="rounded-2xl border border-white/20 bg-white/15 p-4 text-white shadow-lg backdrop-blur-sm">
          <div className="text-white">
            <Icon name="graduation" size={25} />
          </div>

          <p className="mt-3 text-sm font-bold text-white">
            Student Management
          </p>

          <p className="mt-1 text-xs leading-relaxed text-white/75">
            Manage students and daily attendance.
          </p>
        </div>

        {/* Logged In User */}
        <div className="rounded-xl border border-white/20 bg-white/10 p-3">
          <div className="flex items-center gap-3">

            {/* User Avatar */}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-purple-700 font-bold">
              {user?.name?.charAt(0).toUpperCase() || "A"}
            </div>

            {/* User Details */}
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-white">
                {user?.name || "Admin"}
              </p>

              <p className="truncate text-xs text-white/70">
                {user?.email || "Administrator"}
              </p>
            </div>

          </div>

          {/* Logout Button */}
          <button
            onClick={handleLogout}
            className="mt-3 flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/10 px-3 py-2.5 text-sm font-semibold text-white transition hover:bg-white hover:text-purple-700"
          >
            <Icon name="logout" size={17} />
            Logout
          </button>
        </div>

      </div>
    </aside>
  );
}
