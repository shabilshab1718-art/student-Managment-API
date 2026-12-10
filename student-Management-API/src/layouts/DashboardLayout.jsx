
import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Header from "../components/Header";
import { useTheme } from "../context/ThemeContext";

export default function DashboardLayout() {
  const { isDark } = useTheme();

  return (
    <div
      className={`min-h-screen transition-colors ${
        isDark
          ? "bg-[#101010] text-white"
          : "bg-[#f5f6fa] text-gray-900"
      }`}
    >
      <Sidebar />

      <div className="ml-64 min-h-screen">
        <Header />

        <main className="p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
