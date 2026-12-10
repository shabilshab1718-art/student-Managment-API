
import { useEffect, useState } from "react";

// Get current local date
const getLocalDate = () => {
  const date = new Date();

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

// Empty form values
const createEmptyForm = () => ({
  id: "",
  name: "",
  email: "",
  phone: "",
  course: "",
  joiningDate: getLocalDate(),
});

// Inline SVG icons (no external icon package required)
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
    case "user":
      return (
        <svg {...common}>
          <path d="M20 21a8 8 0 0 0-16 0" />
          <circle cx="12" cy="8" r="4" />
        </svg>
      );

    case "close":
      return (
        <svg {...common}>
          <path d="m18 6-12 12M6 6l12 12" />
        </svg>
      );

    case "calendar":
      return (
        <svg {...common}>
          <rect x="3" y="4" width="18" height="17" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      );

    default:
      return null;
  }
}

export default function StudentForm({
  initialData = null,
  onSubmit,
  onCancel,
}) {
  const [form, setForm] = useState(createEmptyForm);
  const [error, setError] = useState("");

  // Load student data when editing
  useEffect(() => {
    setForm(
      initialData
        ? { ...createEmptyForm(), ...initialData }
        : createEmptyForm()
    );

    setError("");
  }, [initialData]);

  // Handle input changes
  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "phone") {
      setForm((prev) => ({
        ...prev,
        phone: value.replace(/\D/g, "").slice(0, 10),
      }));
    } else {
      setForm((prev) => ({
        ...prev,
        [name]: value,
      }));
    }

    setError("");
  };

  // Validate and submit form
  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanedForm = {
      ...form,
      id: form.id.trim(),
      name: form.name.trim(),
      email: form.email.trim(),
      phone: form.phone.trim(),
      course: form.course.trim(),
    };

    if (
      !cleanedForm.id ||
      !cleanedForm.name ||
      !cleanedForm.email ||
      !cleanedForm.phone ||
      !cleanedForm.course ||
      !cleanedForm.joiningDate
    ) {
      setError("Please fill in all fields.");
      return;
    }

    if (!/^\d{10}$/.test(cleanedForm.phone)) {
      setError("Phone number must contain exactly 10 digits.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanedForm.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    if (cleanedForm.joiningDate > getLocalDate()) {
      setError("Joining date cannot be in the future.");
      return;
    }

    if (typeof onSubmit !== "function") {
      setError("Unable to submit the form. Please try again.");
      return;
    }

    onSubmit(cleanedForm);
  };

  const inputClass = `
    w-full rounded-xl border border-gray-200
    bg-gray-50 px-4 py-3 text-sm text-gray-900
    outline-none transition
    focus:border-[var(--accent-color)]
    focus:ring-2 focus:ring-[var(--accent-color)]/20
    dark:border-gray-700 dark:bg-[#222222]
    dark:text-white
  `;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-black/50 p-4">

      <div className="my-auto w-full max-w-2xl rounded-2xl bg-white p-6 shadow-2xl dark:bg-[#1b1b1b]">

        {/* Header */}
        <div className="mb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">

            <div
              className="rounded-xl p-3"
              style={{
                backgroundColor:
                  "color-mix(in srgb, var(--accent-color) 12%, transparent)",
                color: "var(--accent-color)",
              }}
            >
              <Icon name="user" size={22} />
            </div>

            <div>
              <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                {initialData ? "Edit Student" : "Add New Student"}
              </h2>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                Enter student information below.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg p-2 text-gray-500 transition hover:bg-gray-100 hover:text-gray-900 dark:hover:bg-gray-800 dark:hover:text-white"
            aria-label="Close form"
          >
            <Icon name="close" size={20} />
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-5">

          <div className="grid gap-5 sm:grid-cols-2">

            {/* Student ID */}
            <div>
              <label
                htmlFor="student-id"
                className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                Student ID
              </label>

              <input
                id="student-id"
                name="id"
                value={form.id}
                onChange={handleChange}
                placeholder="STU001"
                required
                disabled={Boolean(initialData)}
                className={`${inputClass} disabled:cursor-not-allowed disabled:opacity-50`}
              />
            </div>

            <input
  id="student-name"
  name="name"
  value={form.name}
  onChange={(e) => {
    const value = e.target.value.replace(/[0-9]/g, "");
    handleChange({
      target: {
        name: "name",
        value,
      },
    });
  }}
  placeholder="Enter full name"
  required
  className={inputClass}
/>

            {/* Email */}
            <div>
              <label
                htmlFor="student-email"
                className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                Email Address
              </label>

              <input
                id="student-email"
                name="email"
                type="email"
                value={form.email}
                onChange={handleChange}
                placeholder="student@gmail.com"
                required
                className={inputClass}
              />
            </div>

            {/* Phone */}
            <div>
              <label
                htmlFor="student-phone"
                className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                Phone Number
              </label>

              <input
                id="student-phone"
                name="phone"
                type="tel"
                value={form.phone}
                onChange={handleChange}
                placeholder="9876543210"
                maxLength={10}
                inputMode="numeric"
                required
                className={inputClass}
              />
            </div>

            {/* Course */}
<div>
  <label
    htmlFor="student-course"
    className="mb-2 block text-sm font-semibold text-gray-700 dark:text-gray-200"
  >
    Course
  </label>

  <input
    id="student-course"
    name="course"
    value={form.course}
    onChange={(e) => {
      const value = e.target.value.replace(/[0-9]/g, "");
      handleChange({
        target: {
          name: "course",
          value,
        },
      });
    }}
    placeholder="React JS"
    required
    className={inputClass}
  />
</div>

            {/* Joining Date */}
            <div>
              <label
                htmlFor="joining-date"
                className="mb-2 flex items-center gap-2 text-sm font-semibold text-gray-700 dark:text-gray-200"
              >
                <Icon name="calendar" size={16} />
                Joining Date
              </label>

              <input
                id="joining-date"
                name="joiningDate"
                type="date"
                value={form.joiningDate}
                onChange={handleChange}
                max={getLocalDate()}
                required
                className={inputClass}
              />
            </div>

          </div>

          {/* Validation error */}
          {error && (
            <p
              role="alert"
              className="rounded-xl bg-red-50 p-3 text-sm text-red-600 dark:bg-red-950/30 dark:text-red-400"
            >
              {error}
            </p>
          )}

          {/* Footer buttons */}
          <div className="flex justify-end gap-3 border-t border-gray-200 pt-5 dark:border-gray-700">

            <button
              type="button"
              onClick={onCancel}
              className="rounded-xl border border-gray-300 px-5 py-3 text-sm font-semibold text-gray-700 transition hover:bg-gray-100 dark:border-gray-700 dark:text-gray-200 dark:hover:bg-gray-800"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="rounded-xl px-6 py-3 text-sm font-semibold text-white transition hover:opacity-90"
              style={{
                backgroundColor: "var(--accent-color)",
              }}
            >
              {initialData ? "Update Student" : "Add Student"}
            </button>

          </div>
        </form>
      </div>
    </div>
  );
}
