
import { useMemo, useState } from "react";
import { useStudents } from "../context/StudentContext";

// Reusable inline SVG icons (no lucide-react required)
function Icon({ name, size = 20, className = "" }) {
  const common = {
    width: size,
    height: size,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round",
    strokeLinejoin: "round",
    className,
  };

  switch (name) {
    case "calendar":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );

    case "user":
      return (
        <svg {...common}>
          <circle cx="12" cy="8" r="4" />
          <path d="M5 21a7 7 0 0 1 14 0" />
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

    default:
      return null;
  }
}

export default function History() {
  const {
    students = [],
    attendance = {},
    getStudentAttendanceSummary,
  } = useStudents();

  const [selectedDate, setSelectedDate] = useState("");
  const [selectedStudent, setSelectedStudent] = useState("all");

  // Attendance records for selected date
  const dateRecords = selectedDate
    ? attendance[selectedDate] || {}
    : {};

  // Filter attendance records
  const filteredRecords = useMemo(() => {
    return Object.entries(attendance)
      .filter(([date]) => !selectedDate || date === selectedDate)
      .flatMap(([date, records]) =>
        Object.entries(records || {})
          .filter(
            ([studentId]) =>
              selectedStudent === "all" ||
              studentId === selectedStudent
          )
          .map(([studentId, status]) => ({
            date,
            studentId,
            status,
          }))
      )
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [attendance, selectedDate, selectedStudent]);

  // Selected student attendance summary
  const selectedSummary =
    selectedStudent !== "all" && getStudentAttendanceSummary
      ? getStudentAttendanceSummary(selectedStudent)
      : null;

  // Get student name
  const getStudentName = (id) =>
    students.find((student) => student.id === id)?.name ||
    "Deleted student";

  const presentCount = Object.values(dateRecords).filter(
    (status) => status === "Present"
  ).length;

  const absentCount = Object.values(dateRecords).filter(
    (status) => status === "Absent"
  ).length;

  return (
    <div className="space-y-7">
      {/* Page Header */}
      <div>
        <p
          className="text-sm font-semibold"
          style={{ color: "var(--accent-color)" }}
        >
          REPORTS
        </p>

        <h1 className="mt-2 text-3xl font-bold text-gray-900 dark:text-white">
          Attendance History
        </h1>

        <p className="mt-2 text-sm text-gray-500">
          View attendance records by date or student.
        </p>
      </div>

      {/* Filters */}
      <div className="grid gap-4 md:grid-cols-2">
        {/* Date Filter */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-[#1b1b1b]">
          <label
            htmlFor="history-date"
            className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200"
          >
            <Icon
              name="calendar"
              size={18}
              className="text-[var(--accent-color)]"
            />
            Filter by date
          </label>

          <input
            id="history-date"
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 text-sm outline-none focus:border-[var(--accent-color)] dark:border-gray-700 dark:text-white"
          />
        </div>

        {/* Student Filter */}
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-[#1b1b1b]">
          <label
            htmlFor="history-student"
            className="mb-3 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200"
          >
            <Icon
              name="user"
              size={18}
              className="text-[var(--accent-color)]"
            />
            Filter by student
          </label>

          <select
            id="history-student"
            value={selectedStudent}
            onChange={(e) => setSelectedStudent(e.target.value)}
            className="w-full rounded-xl border border-gray-200 bg-transparent px-4 py-3 text-sm outline-none focus:border-[var(--accent-color)] dark:border-gray-700 dark:text-white"
          >
            <option value="all" className="text-black">
              All Students
            </option>

            {students.map((student) => (
              <option
                key={student.id}
                value={student.id}
                className="text-black"
              >
                {student.name} ({student.id})
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Student Summary */}
      {selectedStudent !== "all" && selectedSummary && (
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-[#1b1b1b]">
            <Icon
              name="check"
              size={24}
              className="text-green-500"
            />

            <h2 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
              {selectedSummary.present}
            </h2>

            <p className="text-sm text-gray-500">Present Days</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-[#1b1b1b]">
            <Icon
              name="close"
              size={24}
              className="text-red-500"
            />

            <h2 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
              {selectedSummary.absent}
            </h2>

            <p className="text-sm text-gray-500">Absent Days</p>
          </div>

          <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-[#1b1b1b]">
            <Icon
              name="user"
              size={24}
              className="text-[var(--accent-color)]"
            />

            <h2 className="mt-3 text-2xl font-bold text-gray-900 dark:text-white">
              {selectedSummary.percentage}%
            </h2>

            <p className="text-sm text-gray-500">
              Attendance Percentage
            </p>
          </div>
        </div>
      )}

      {/* Selected Date Summary */}
      {selectedDate && (
        <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-[#1b1b1b]">
          <h2 className="font-bold text-gray-900 dark:text-white">
            Selected Date Summary
          </h2>

          <div className="mt-4 flex flex-wrap gap-5 text-sm">
            <span className="font-medium text-green-600">
              Present: {presentCount}
            </span>

            <span className="font-medium text-red-500">
              Absent: {absentCount}
            </span>
          </div>
        </div>
      )}

      {/* Attendance Records */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 dark:border-gray-800 dark:bg-[#1b1b1b]">
        <div className="mb-5">
          <h2 className="text-lg font-bold text-gray-900 dark:text-white">
            Attendance Records
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            {filteredRecords.length} attendance records found.
          </p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[600px] text-left">
            <thead>
              <tr className="border-b border-gray-200 text-xs uppercase text-gray-500 dark:border-gray-700">
                <th className="px-4 py-4">Date</th>
                <th className="px-4 py-4">Student</th>
                <th className="px-4 py-4">Student ID</th>
                <th className="px-4 py-4">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.map((record) => (
                <tr
                  key={`${record.date}-${record.studentId}`}
                  className="border-b border-gray-100 dark:border-gray-800"
                >
                  <td className="px-4 py-4 text-sm text-gray-700 dark:text-gray-300">
                    {record.date}
                  </td>

                  <td className="px-4 py-4 text-sm font-semibold text-gray-900 dark:text-white">
                    {getStudentName(record.studentId)}
                  </td>

                  <td className="px-4 py-4 text-sm text-gray-500">
                    {record.studentId}
                  </td>

                  <td className="px-4 py-4">
                    <span
                      className={`rounded-full px-3 py-1.5 text-xs font-semibold ${
                        record.status === "Present"
                          ? "bg-green-100 text-green-700 dark:bg-green-950/40 dark:text-green-400"
                          : "bg-red-100 text-red-700 dark:bg-red-950/40 dark:text-red-400"
                      }`}
                    >
                      {record.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Empty State */}
          {filteredRecords.length === 0 && (
            <div className="py-12 text-center">
              <Icon
                name="calendar"
                size={36}
                className="mx-auto mb-3 text-gray-400"
              />

              <p className="text-sm font-semibold text-gray-700 dark:text-gray-300">
                No attendance records found
              </p>

              <p className="mt-1 text-sm text-gray-500">
                Try selecting a different date or student.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
