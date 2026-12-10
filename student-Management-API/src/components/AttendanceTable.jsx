
import { Check, X, Clock, Users } from "lucide-react";

export default function AttendanceTable({
  students = [],
  records = {},
  onStatusChange,
}) {
 
  if (!Array.isArray(students) || students.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-gray-100 dark:bg-gray-800">
          <Users size={28} className="text-gray-400" />
        </div>

        <h3 className="text-base font-semibold text-gray-800 dark:text-gray-100">
          No students found
        </h3>

        <p className="mt-2 max-w-xs text-sm text-gray-500 dark:text-gray-400">
          No registered students are available for attendance.
          Add students to get started.
        </p>
      </div>
    );
  }


  const handleStatusChange = (studentId, status) => {
    if (!studentId || typeof onStatusChange !== "function") {
      return;
    }

    if (status !== "Present" && status !== "Absent") {
      return;
    }

    onStatusChange(studentId, status);
  };

  return (
    <div className="w-full overflow-x-auto rounded-2xl border border-gray-200 dark:border-gray-800">
      <table className="w-full min-w-[750px] text-left">

        {/* Table Header */}
        <thead>
          <tr className="border-b border-gray-200 bg-gray-50 text-xs uppercase tracking-wider text-gray-500 dark:border-gray-700 dark:bg-[#252525] dark:text-gray-400">
            <th className="px-5 py-4 font-semibold">
              Student
            </th>

            <th className="px-5 py-4 font-semibold">
              Student ID
            </th>

            <th className="px-5 py-4 font-semibold">
              Course
            </th>

            <th className="px-5 py-4 font-semibold">
              Attendance Status
            </th>
          </tr>
        </thead>

        {/* Table Body */}
        <tbody>
          {students.map((student, index) => {
            const studentId = student?.id;
            const studentName =
              student?.name?.trim() || "Unknown Student";

            const status = studentId
              ? records?.[studentId] || ""
              : "";

            const isDisabled =
              !studentId ||
              typeof onStatusChange !== "function";

            return (
              <tr
                key={studentId || `student-${index}`}
                className="border-b border-gray-100 last:border-0 transition hover:bg-gray-50/70 dark:border-gray-800 dark:hover:bg-[#252525]"
              >
                {/* Student Details */}
                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-sm font-bold text-white"
                      style={{
                        backgroundColor: "var(--accent-color)",
                      }}
                    >
                      {studentName.charAt(0).toUpperCase()}
                    </div>

                    <div>
                      <p className="text-sm font-semibold text-gray-800 dark:text-gray-100">
                        {studentName}
                      </p>

                      <p className="mt-0.5 text-xs text-gray-400">
                        Student
                      </p>
                    </div>
                  </div>
                </td>

                {/* Student ID */}
                <td className="px-5 py-4">
                  <span className="rounded-lg bg-gray-100 px-2.5 py-1.5 text-xs font-medium text-gray-600 dark:bg-gray-800 dark:text-gray-300">
                    {studentId || "N/A"}
                  </span>
                </td>

                {/* Course */}
                <td className="px-5 py-4 text-sm text-gray-700 dark:text-gray-300">
                  {student?.course || "Not assigned"}
                </td>

                {/* Attendance Status */}
                <td className="px-5 py-4">
                  <div className="flex flex-wrap items-center gap-2">

                    {/* Present Button */}
                    <button
                      type="button"
                      disabled={isDisabled}
                      onClick={() =>
                        handleStatusChange(studentId, "Present")
                      }
                      aria-label={`Mark ${studentName} as present`}
                      aria-pressed={status === "Present"}
                      className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                        status === "Present"
                          ? "bg-green-600 text-white shadow-sm"
                          : "bg-green-50 text-green-700 hover:bg-green-100 dark:bg-green-950/40 dark:text-green-400 dark:hover:bg-green-950"
                      }`}
                    >
                      <Check size={14} />
                      Present
                    </button>

                    {/* Absent Button */}
                    <button
                      type="button"
                      disabled={isDisabled}
                      onClick={() =>
                        handleStatusChange(studentId, "Absent")
                      }
                      aria-label={`Mark ${studentName} as absent`}
                      aria-pressed={status === "Absent"}
                      className={`flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${
                        status === "Absent"
                          ? "bg-red-500 text-white shadow-sm"
                          : "bg-red-50 text-red-600 hover:bg-red-100 dark:bg-red-950/40 dark:text-red-400 dark:hover:bg-red-950"
                      }`}
                    >
                      <X size={14} />
                      Absent
                    </button>

                    {/* Not Marked */}
                    {!status && (
                      <span className="flex items-center gap-1 text-xs font-medium text-gray-400">
                        <Clock size={14} />
                        Not marked
                      </span>
                    )}
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
