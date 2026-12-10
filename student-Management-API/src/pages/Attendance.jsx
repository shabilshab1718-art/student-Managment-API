
import { useState } from "react";

import AttendanceTable from "../components/AttendanceTable";
import { useStudents } from "../context/StudentContext";

// Inline SVG icons
function Icon({ name, size = 22 }) {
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
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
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

    case "check":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <path d="m8 12 3 3 5-6" />
        </svg>
      );

    case "close":
      return (
        <svg {...common}>
          <circle cx="12" cy="12" r="10" />
          <path d="m15 9-6 6m0-6 6 6" />
        </svg>
      );

    case "trend":
      return (
        <svg {...common}>
          <path d="m3 17 6-6 4 4 8-8" />
          <path d="M15 7h6v6" />
        </svg>
      );

    case "clipboard":
      return (
        <svg {...common}>
          <rect x="5" y="4" width="14" height="17" rx="2" />
          <path d="M9 4.5V3h6v1.5M9 12h6M9 16h6" />
        </svg>
      );

    default:
      return null;
  }
}

export default function Attendance() {
  const {
    students = [],
    getAttendanceForDate,
    setStudentAttendance,
    getToday,
  } = useStudents();

  // Get today's local date from context
  const today =
    typeof getToday === "function"
      ? getToday()
      : "";

  const [selectedDate, setSelectedDate] = useState(today);

  const [message, setMessage] = useState({
    text: "",
    type: "success",
  });

  // Get attendance records for selected date
  const records =
    typeof getAttendanceForDate === "function" && selectedDate
      ? getAttendanceForDate(selectedDate) || {}
      : {};

  // Calculate attendance
  const present = Object.values(records).filter(
    (status) => status === "Present"
  ).length;

  const absent = Object.values(records).filter(
    (status) => status === "Absent"
  ).length;

  const marked = present + absent;

  const remaining = Math.max(students.length - marked, 0);

  // Attendance percentage based on total students
  const percentage =
    students.length > 0
      ? Math.round((present / students.length) * 100)
      : 0;

  // Attendance completion percentage
  const completionPercentage =
    students.length > 0
      ? Math.round((marked / students.length) * 100)
      : 0;

  // Handle date selection
  const handleDateChange = (e) => {
    setSelectedDate(e.target.value);

    setMessage({
      text: "",
      type: "success",
    });
  };

  // Handle attendance status
  const handleStatusChange = (studentId, status) => {
    if (!selectedDate || selectedDate > today) {
      setMessage({
        text: "Please select a valid attendance date.",
        type: "error",
      });
      return;
    }

    const studentExists = students.some(
      (student) => student.id === studentId
    );

    if (!studentId || !studentExists) {
      setMessage({
        text: "Invalid student selected.",
        type: "error",
      });
      return;
    }

    if (!["Present", "Absent"].includes(status)) {
      setMessage({
        text: "Invalid attendance status.",
        type: "error",
      });
      return;
    }

    if (typeof setStudentAttendance !== "function") {
      setMessage({
        text: "Unable to update attendance. Please try again.",
        type: "error",
      });
      return;
    }

    setStudentAttendance(selectedDate, studentId, status);

    setMessage({
      text: `${status} status updated successfully.`,
      type: "success",
    });
  };

  // Statistics cards
  const statCards = [
    {
      title: "Total Students",
      value: students.length,
      icon: "users",
      iconColor: "text-blue-600 dark:text-blue-400",
      bgColor: "bg-blue-50 dark:bg-blue-950/40",
    },
    {
      title: "Present Students",
      value: present,
      icon: "check",
      iconColor: "text-green-600 dark:text-green-400",
      bgColor: "bg-green-50 dark:bg-green-950/40",
    },
    {
      title: "Absent Students",
      value: absent,
      icon: "close",
      iconColor: "text-red-600 dark:text-red-400",
      bgColor: "bg-red-50 dark:bg-red-950/40",
    },
  ];

  return (
    <div className="space-y-7">

      {/* Page Header */}
      <div>
        <p
          className="text-sm font-semibold tracking-wider"
          style={{ color: "var(--accent-color)" }}
        >
          DAILY RECORDS
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
          Attendance Management
        </h1>

        <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
          Mark and update student attendance.
        </p>
      </div>

      {/* Date Selection */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-[#1b1b1b]">

        <label
          htmlFor="attendance-date"
          className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-800 dark:text-gray-200"
        >
          <span style={{ color: "var(--accent-color)" }}>
            <Icon name="calendar" size={18} />
          </span>

          Select Attendance Date
        </label>

        <input
          id="attendance-date"
          type="date"
          value={selectedDate}
          max={today}
          onChange={handleDateChange}
          className="w-full max-w-xs rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm outline-none transition focus:border-[var(--accent-color)] dark:border-gray-700 dark:bg-[#222222] dark:text-white"
        />
      </div>

      {/* Attendance Statistics */}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">

        {statCards.map((card) => (
          <div
            key={card.title}
            className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-[#1b1b1b]"
          >
            <div
              className={`w-fit rounded-xl p-3 ${card.bgColor} ${card.iconColor}`}
            >
              <Icon name={card.icon} size={22} />
            </div>

            <h2 className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">
              {card.value}
            </h2>

            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
              {card.title}
            </p>
          </div>
        ))}

        {/* Attendance Percentage */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-[#1b1b1b]">

          <div
            className="w-fit rounded-xl p-3"
            style={{
              color: "var(--accent-color)",
              backgroundColor:
                "color-mix(in srgb, var(--accent-color) 12%, transparent)",
            }}
          >
            <Icon name="trend" size={22} />
          </div>

          <h2 className="mt-4 text-3xl font-bold text-gray-900 dark:text-white">
            {percentage}%
          </h2>

          <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
            Attendance Percentage
          </p>
        </div>
      </div>

      {/* Attendance Table Container */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-[#1b1b1b]">

        {/* Table Header */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">

          <div>
            <div className="flex items-center gap-2">

              <span style={{ color: "var(--accent-color)" }}>
                <Icon name="clipboard" size={20} />
              </span>

              <h2 className="text-lg font-bold text-gray-900 dark:text-white">
                Student Attendance
              </h2>
            </div>

            <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
              {marked} of {students.length} students marked
            </p>
          </div>

          <span
            className="rounded-full px-4 py-2 text-xs font-semibold"
            style={{
              color: "var(--accent-color)",
              backgroundColor:
                "color-mix(in srgb, var(--accent-color) 12%, transparent)",
            }}
          >
            {remaining} Remaining
          </span>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">

          <div className="mb-2 flex justify-between text-xs text-gray-500 dark:text-gray-400">
            <span>Attendance completion</span>
            <span>{completionPercentage}%</span>
          </div>

          <div className="h-2 overflow-hidden rounded-full bg-gray-100 dark:bg-gray-800">
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${completionPercentage}%`,
                backgroundColor: "var(--accent-color)",
              }}
            />
          </div>
        </div>

        {/* Success / Error Message */}
        {message.text && (
          <div
            role="status"
            className={`mb-4 rounded-xl p-3 text-sm ${
              message.type === "error"
                ? "bg-red-50 text-red-700 dark:bg-red-950/30 dark:text-red-400"
                : "bg-green-50 text-green-700 dark:bg-green-950/30 dark:text-green-400"
            }`}
          >
            {message.text}
          </div>
        )}

        {/* Attendance Table */}
        <AttendanceTable
          students={students}
          records={records}
          onStatusChange={handleStatusChange}
        />

      </div>
    </div>
  );
}
