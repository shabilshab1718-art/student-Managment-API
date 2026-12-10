
import { Link } from "react-router-dom";

import { useStudents } from "../context/StudentContext";
import { useTheme } from "../context/ThemeContext";
import { useAuth } from "../context/AuthContext";

// Theme icon
function ThemeIcon({ isDark }) {
  return isDark ? (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2" />
    </svg>
  ) : (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
    >
      <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
    </svg>
  );
}

export default function Header() {
  const { settings = {} } = useStudents();
  const { preferences, isDark, toggleTheme } = useTheme();
  const { user } = useAuth();

  const instituteName =
    settings?.instituteName || "My Institute";

  const userName =
    user?.name || preferences?.name || "Admin";

  return (
    <header
      className={`sticky top-0 z-20 flex h-20 items-center justify-between border-b px-4 backdrop-blur sm:px-6 lg:px-8 transition-colors ${
        isDark
          ? "border-purple-900 bg-[#171326]/95 text-white"
          : "border-purple-100 bg-white/95 text-gray-900"
      }`}
    >
      {/* Institute Information */}
      <div className="min-w-0">
        <h2 className="truncate text-lg font-bold">
          {instituteName}
        </h2>

        <p
          className={`text-xs ${
            isDark ? "text-gray-400" : "text-gray-500"
          }`}
        >
          Student Management Dashboard
        </p>
      </div>

      {/* Right Actions */}
      <div className="flex shrink-0 items-center gap-3 sm:gap-5">

        {/* Theme Toggle */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label="Toggle theme"
          title="Toggle theme"
          className={`rounded-full p-2 transition ${
            isDark
              ? "text-yellow-300 hover:bg-purple-900"
              : "text-purple-700 hover:bg-purple-100"
          }`}
        >
          <ThemeIcon isDark={isDark} />
        </button>

        {/* Notification Button */}
        <button
          type="button"
          aria-label="Notifications"
          title="Notifications"
          className={`relative rounded-full p-2 transition ${
            isDark
              ? "text-gray-300 hover:bg-purple-900"
              : "text-purple-700 hover:bg-purple-100"
          }`}
        >
          <svg
            width="21"
            height="21"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
            <path d="M10 21h4" />
          </svg>

          <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-pink-500" />
        </button>

        {/* Register Button */}
        <Link
          to="/register"
          className="rounded-full bg-purple-600 px-4 py-2 text-xs font-semibold text-white shadow-md transition hover:bg-purple-700 sm:text-sm"
        >
          Register
        </Link>

        {/* User Profile */}
        <div
          title={userName}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-purple-600 to-pink-500 text-sm font-bold text-white shadow-md"
        >
          {userName.charAt(0).toUpperCase()}
        </div>

      </div>
    </header>
  );
}
