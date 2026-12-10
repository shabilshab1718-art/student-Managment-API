
import { useState, useEffect } from "react";
import { useStudents } from "../context/StudentContext";
import { useTheme } from "../context/ThemeContext";

// Reusable SVG Icon Component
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

  const icons = {
    building: (
      <>
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <path d="M9 21V9h6v12" />
        <path d="M7 7h.01M17 7h.01M7 11h.01M17 11h.01" />
      </>
    ),

    book: (
      <>
        <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
        <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2Z" />
      </>
    ),

    save: (
      <>
        <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z" />
        <path d="M17 21v-8H7v8" />
        <path d="M7 3v5h8" />
      </>
    ),

    reset: (
      <>
        <path d="M3 12a9 9 0 1 0 2.64-6.36L3 8" />
        <path d="M3 3v5h5" />
        <path d="M12 7v5l3 2" />
      </>
    ),

    check: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="m8 12 2.5 2.5L16 9" />
      </>
    ),

    alert: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4" />
        <path d="M12 16h.01" />
      </>
    ),
  };

  return <svg {...common}>{icons[name] || null}</svg>;
}

export default function Settings() {
  const {
    settings,
    updateSettings,
    resetAttendance,
  } = useStudents();

  const { isDark } = useTheme();

  const [form, setForm] = useState({
    instituteName: "",
    defaultCourse: "",
  });

  const [message, setMessage] = useState("");
  const [messageType, setMessageType] = useState("");
  const [showConfirm, setShowConfirm] = useState(false);

  // Load saved settings
  useEffect(() => {
    setForm({
      instituteName: settings?.instituteName || "",
      defaultCourse: settings?.defaultCourse || "",
    });
  }, [settings]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // Show notification
  const showMessage = (text, type) => {
    setMessage(text);
    setMessageType(type);
  };

  // Save settings
  const handleSave = (e) => {
    e.preventDefault();

    const instituteName = form.instituteName.trim();
    const defaultCourse = form.defaultCourse.trim();

    if (!instituteName || !defaultCourse) {
      showMessage("Please fill in all fields.", "error");
      return;
    }

    if (typeof updateSettings !== "function") {
      showMessage(
        "Unable to update settings. Check StudentContext.",
        "error"
      );
      return;
    }

    updateSettings({
      instituteName,
      defaultCourse,
    });

    showMessage("Settings saved successfully!", "success");
  };

  // Reset attendance
  const handleResetAttendance = () => {
    if (typeof resetAttendance !== "function") {
      showMessage("Unable to reset attendance.", "error");
      setShowConfirm(false);
      return;
    }

    resetAttendance();
    setShowConfirm(false);

    showMessage(
      "Attendance records have been reset.",
      "success"
    );
  };

  // Dynamic styles
  const cardClass = `rounded-2xl border p-6 shadow-sm ${
    isDark
      ? "border-gray-800 bg-gray-900"
      : "border-gray-200 bg-white"
  }`;

  const headingClass = isDark
    ? "text-white"
    : "text-gray-900";

  const mutedClass = isDark
    ? "text-gray-400"
    : "text-gray-500";

  const inputClass = `mt-2 w-full rounded-xl border px-4 py-3 outline-none transition focus:border-[var(--accent-color)] focus:ring-2 focus:ring-[var(--accent-color)]/20 ${
    isDark
      ? "border-gray-700 bg-gray-800 text-white placeholder:text-gray-500"
      : "border-gray-200 bg-gray-50 text-gray-900 placeholder:text-gray-400"
  }`;

  return (
    <div className="space-y-6">

      {/* Page Header */}
      <div>
        <p
          className="text-sm font-semibold tracking-wider"
          style={{ color: "var(--accent-color)" }}
        >
          PREFERENCES
        </p>

        <h1 className={`mt-2 text-3xl font-bold ${headingClass}`}>
          Settings
        </h1>

        <p className={`mt-2 text-sm ${mutedClass}`}>
          Manage your institute information and attendance preferences.
        </p>
      </div>

      {/* Notification */}
      {message && (
        <div
          role="status"
          className={`flex items-center gap-3 rounded-xl border p-4 ${
            messageType === "success"
              ? "border-green-200 bg-green-50 text-green-700 dark:border-green-900 dark:bg-green-950/40 dark:text-green-400"
              : "border-red-200 bg-red-50 text-red-700 dark:border-red-900 dark:bg-red-950/40 dark:text-red-400"
          }`}
        >
          <Icon
            name={messageType === "success" ? "check" : "alert"}
            size={20}
          />

          <p className="text-sm font-medium">{message}</p>

          <button
            type="button"
            onClick={() => setMessage("")}
            className="ml-auto text-lg"
            aria-label="Close notification"
          >
            ×
          </button>
        </div>
      )}

      {/* Institute Information */}
      <div className={cardClass}>
        <div className="mb-6 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[var(--accent-color)]/10 text-[var(--accent-color)]">
            <Icon name="building" size={23} />
          </div>

          <div>
            <h2 className={`text-lg font-semibold ${headingClass}`}>
              Institute Information
            </h2>

            <p className={`text-sm ${mutedClass}`}>
              Update your institute details.
            </p>
          </div>
        </div>

        <form onSubmit={handleSave} className="space-y-5">

          {/* Institute Name */}
          <div>
            <label
              htmlFor="instituteName"
              className={`text-sm font-medium ${headingClass}`}
            >
              Institute Name
            </label>

            <input
              id="instituteName"
              type="text"
              name="instituteName"
              value={form.instituteName}
              onChange={handleChange}
              placeholder="Enter institute name"
              className={inputClass}
              required
            />
          </div>

          {/* Default Course */}
          <div>
            <label
              htmlFor="defaultCourse"
              className={`text-sm font-medium ${headingClass}`}
            >
              Default Course Name
            </label>

            <div className="relative">
              <span
                className={`absolute left-4 top-1/2 -translate-y-1/2 ${mutedClass}`}
              >
                <Icon name="book" size={18} />
              </span>

              <input
                id="defaultCourse"
                type="text"
                name="defaultCourse"
                value={form.defaultCourse}
                onChange={handleChange}
                placeholder="Enter default course"
                className={`${inputClass} pl-11`}
                required
              />
            </div>
          </div>

          {/* Save Button */}
          <div className="flex justify-end">
            <button
              type="submit"
              className="flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-semibold text-white shadow-md transition hover:-translate-y-0.5 hover:opacity-90"
              style={{
                backgroundColor: "var(--accent-color)",
              }}
            >
              <Icon name="save" size={18} />
              Save Changes
            </button>
          </div>
        </form>
      </div>

      {/* Attendance Management */}
      <div className={cardClass}>
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10 text-red-500">
            <Icon name="reset" size={23} />
          </div>

          <div>
            <h2 className={`text-lg font-semibold ${headingClass}`}>
              Attendance Management
            </h2>

            <p className={`text-sm ${mutedClass}`}>
              Manage your saved attendance records.
            </p>
          </div>
        </div>

        <div
          className={`flex flex-col gap-4 rounded-xl border p-5 sm:flex-row sm:items-center sm:justify-between ${
            isDark
              ? "border-gray-700 bg-gray-800/60"
              : "border-gray-200 bg-gray-50"
          }`}
        >
          <div>
            <h3 className={`font-semibold ${headingClass}`}>
              Reset Attendance Records
            </h3>

            <p className={`mt-1 max-w-lg text-sm leading-6 ${mutedClass}`}>
              This will permanently clear all attendance records.
              Your registered student information and institute settings
              will not be deleted.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowConfirm(true)}
            className="shrink-0 rounded-xl border border-red-300 px-5 py-2.5 text-sm font-semibold text-red-500 transition hover:bg-red-500 hover:text-white"
          >
            Reset Attendance
          </button>
        </div>
      </div>

      {/* Confirmation Dialog */}
      {showConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm"
          onClick={() => setShowConfirm(false)}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="reset-title"
            onClick={(e) => e.stopPropagation()}
            className={`w-full max-w-md rounded-2xl p-6 shadow-2xl ${
              isDark ? "bg-gray-900" : "bg-white"
            }`}
          >
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-red-500/10 text-red-500">
              <Icon name="alert" size={25} />
            </div>

            <h2
              id="reset-title"
              className={`text-lg font-bold ${headingClass}`}
            >
              Reset Attendance?
            </h2>

            <p className={`mt-2 text-sm leading-6 ${mutedClass}`}>
              Are you sure you want to delete all attendance records?
              This action cannot be undone.
            </p>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirm(false)}
                className={`rounded-xl px-5 py-2.5 text-sm font-medium ${
                  isDark
                    ? "bg-gray-800 text-gray-300 hover:bg-gray-700"
                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                }`}
              >
                Cancel
              </button>

              <button
                type="button"
                onClick={handleResetAttendance}
                className="rounded-xl bg-red-500 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-red-600"
              >
                Yes, Reset
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
