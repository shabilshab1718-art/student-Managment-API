
import { Link } from "react-router-dom";

import StatCard from "../components/StatCard";
import { useStudents } from "../context/StudentContext";

// Reusable inline icons
function Icon({ name, size = 20 }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };

  const paths = {
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    present: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="m8 12 2.5 2.5L16 9" />
      </>
    ),
    absent: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="m9 9 6 6m0-6-6 6" />
      </>
    ),
    chart: (
      <>
        <path d="M3 3v18h18" />
        <path d="m19 9-5 5-4-4-5 5" />
        <path d="M15 9h4v4" />
      </>
    ),
    arrow: (
      <>
        <path d="M5 12h14" />
        <path d="m12 5 7 7-7 7" />
      </>
    ),
  };

  return <svg {...common}>{paths[name]}</svg>;
}

export default function Dashboard() {
  const {
    students = [],
    getAttendanceForDate,
    getToday,
    settings = {},
  } = useStudents();

  const today = getToday();
  const todayRecords = getAttendanceForDate(today) || {};

  const safeStudents = Array.isArray(students) ? students : [];

  const present = Object.values(todayRecords).filter(
    (status) => status === "Present"
  ).length;

  const absent = Object.values(todayRecords).filter(
    (status) => status === "Absent"
  ).length;

  const marked = present + absent;

  const notMarked = Math.max(safeStudents.length - marked, 0);

  const percentage = safeStudents.length
    ? Math.round((present / safeStudents.length) * 100)
    : 0;

  const instituteName = settings?.instituteName || "My Institute";

  const stats = [
    {
      title: "Total Students",
      value: safeStudents.length,
      description: "Registered students",
      icon: <Icon name="users" size={22} />,
      color: "#c1c1e3",
    },
    {
      title: "Present Students",
      value: present,
      description: "Present today",
      icon: <Icon name="present" size={22} />,
      color: "#16a34a",
    },
    {
      title: "Absent Students",
      value: absent,
      description: "Absent today",
      icon: <Icon name="absent" size={22} />,
      color: "#ef4444",
    },
    {
      title: "Attendance",
      value: `${percentage}%`,
      description: `${marked} students marked`,
      icon: <Icon name="chart" size={22} />,
      color: "#010609",
    },
  ];

  const formattedDate = today
    ? new Date(`${today}T00:00:00`).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "";

  return (
    <div className="space-y-8">

      {/* Dashboard Heading */}
      <div>
        <p
          className="text-sm font-semibold tracking-wider"
          style={{ color: "var(--accent-color)" }}
        >
          OVERVIEW
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
          Dashboard
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Welcome to {instituteName}. Here's your daily overview.
        </p>
      </div>

      {/* Statistics Cards */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </div>

      {/* Attendance and Quick Actions */}
      <div className="grid gap-6 lg:grid-cols-3">

        {/* Today's Attendance */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-[#1b1b1b] lg:col-span-2">

          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Today's Attendance
              </h2>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {formattedDate}
              </p>
            </div>

            <Link
              to="/attendance"
              className="flex items-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              style={{ backgroundColor: "var(--accent-color)" }}
            >
              Mark Attendance
              <Icon name="arrow" size={16} />
            </Link>
          </div>

          {/* Attendance Statistics */}
          <div className="mt-8 grid grid-cols-3 gap-3 sm:gap-4 text-center">

            <div className="rounded-xl bg-green-50 p-4 dark:bg-green-950/30">
              <h3 className="text-2xl font-bold text-green-600">
                {present}
              </h3>
              <p className="mt-1 text-xs font-medium text-green-600">
                Present
              </p>
            </div>

            <div className="rounded-xl bg-red-50 p-4 dark:bg-red-950/30">
              <h3 className="text-2xl font-bold text-red-500">
                {absent}
              </h3>
              <p className="mt-1 text-xs font-medium text-red-500">
                Absent
              </p>
            </div>

            <div className="rounded-xl bg-gray-100 p-4 dark:bg-gray-800">
              <h3 className="text-2xl font-bold text-gray-800 dark:text-white">
                {notMarked}
              </h3>
              <p className="mt-1 text-xs font-medium text-gray-500">
                Not marked
              </p>
            </div>

          </div>

          {/* Attendance Progress */}
          <div className="mt-8">
            <div className="mb-3 flex items-center justify-between text-sm">
              <span className="text-gray-500 dark:text-gray-400">
                Attendance progress
              </span>

              <span className="font-bold text-gray-900 dark:text-white">
                {percentage}%
              </span>
            </div>

            <div className="h-3 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
              <div
                className="h-full rounded-full transition-all duration-500"
                style={{
                  width: `${percentage}%`,
                  backgroundColor: "var(--accent-color)",
                }}
              />
            </div>

            <p className="mt-2 text-xs text-gray-400">
              {present} out of {safeStudents.length} students are present.
            </p>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-[#1b1b1b]">

          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Commonly used shortcuts
          </p>

          <div className="mt-5 space-y-3">
            {[
              { name: "Add New Student", path: "/students" },
              { name: "Mark Attendance", path: "/attendance" },
              { name: "View History", path: "/history" },
            ].map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className="flex items-center justify-between rounded-xl border border-gray-200 p-4 text-sm font-semibold text-gray-700 transition hover:border-[var(--accent-color)] hover:bg-gray-50 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
              >
                {item.name}

                <span style={{ color: "var(--accent-color)" }}>
                  <Icon name="arrow" size={18} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* Recently Registered Students */}
      <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm dark:border-gray-800 dark:bg-[#1b1b1b]">

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-bold text-gray-900 dark:text-white">
              Recently Registered Students
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              Latest student registrations
            </p>
          </div>

          <Link
            to="/students"
            className="text-sm font-semibold transition hover:opacity-70"
            style={{ color: "var(--accent-color)" }}
          >
            View all →
          </Link>
        </div>

        {safeStudents.length === 0 ? (
          <div className="py-12 text-center">
            <div className="mx-auto mb-3 flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 dark:bg-gray-800">
              <Icon name="users" size={24} />
            </div>

            <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
              No students registered yet.
            </p>

            <Link
              to="/students"
              className="mt-3 inline-block text-sm font-semibold"
              style={{ color: "var(--accent-color)" }}
            >
              Add your first student
            </Link>
          </div>
        ) : (
          <div className="mt-5 space-y-1">
            {safeStudents.slice(-5).reverse().map((student, index) => {
              const studentName = student?.name?.trim() || "Unknown Student";

              return (
                <div
                  key={student?.id || `student-${index}`}
                  className="flex items-center justify-between gap-3 rounded-xl border-b border-gray-100 px-3 py-4 last:border-0 transition hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/50"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                      style={{
                        backgroundColor: "var(--accent-color)",
                      }}
                    >
                      {studentName.charAt(0).toUpperCase()}
                    </div>

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-gray-800 dark:text-gray-100">
                        {studentName}
                      </p>

                      <p className="text-xs text-gray-500">
                        {student?.id || "No ID"}
                      </p>
                    </div>
                  </div>

                  <span className="max-w-[120px] truncate rounded-lg bg-gray-100 px-3 py-1.5 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                    {student?.course || "Not assigned"}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
