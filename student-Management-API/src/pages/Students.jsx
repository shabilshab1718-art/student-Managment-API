
import { useMemo, useState } from "react";

import StudentForm from "../components/StudentForm";
import { useStudents } from "../context/StudentContext";

// Inline SVG icons (no lucide-react required)
function Icon({ name, size = 18 }) {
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
    case "plus":
      return (
        <svg {...common}>
          <path d="M12 5v14M5 12h14" />
        </svg>
      );

    case "search":
      return (
        <svg {...common}>
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4-4" />
        </svg>
      );

    case "edit":
      return (
        <svg {...common}>
          <path d="m16 4 4 4M4 20l4-.8L19 8a2.1 2.1 0 0 0-3-3L5 16z" />
        </svg>
      );

    case "delete":
      return (
        <svg {...common}>
          <path d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m4 4v6m6-6v6" />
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

    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="m3 7 9 6 9-6" />
        </svg>
      );

    case "phone":
      return (
        <svg {...common}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.4 19.4 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8L7.1 10.4a16 16 0 0 0 6 6l1.9-1.9a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.7 2.5Z" />
        </svg>
      );

    default:
      return null;
  }
}

export default function Students() {
  const {
    students = [],
    addStudent,
    updateStudent,
    deleteStudent,
  } = useStudents();

  const [search, setSearch] = useState("");
  const [showForm, setShowForm] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);

  // Search students by name or ID
  const filteredStudents = useMemo(() => {
    const query = search.trim().toLowerCase();

    return students.filter((student) => {
      const name = String(student.name || "").toLowerCase();
      const id = String(student.id || "").toLowerCase();

      return name.includes(query) || id.includes(query);
    });
  }, [students, search]);

  // Add or update student
  const handleSubmit = (form) => {
    const id = String(form.id || "").trim();
    const name = String(form.name || "").trim();

    if (!id || !name) {
      alert("Student ID and name are required.");
      return;
    }

    // Check duplicate ID when adding a student
    if (
      !editingStudent &&
      students.some(
        (student) =>
          String(student.id).toLowerCase() === id.toLowerCase()
      )
    ) {
      alert("This student ID already exists.");
      return;
    }

    const studentData = {
      ...form,
      id,
      name,
      email: String(form.email || "").trim(),
      phone: String(form.phone || "").trim(),
      course: String(form.course || "").trim(),
    };

    if (editingStudent) {
      updateStudent(editingStudent.id, studentData);
    } else {
      addStudent(studentData);
    }

    setShowForm(false);
    setEditingStudent(null);
  };

  // Open edit form
  const handleEdit = (student) => {
    setEditingStudent(student);
    setShowForm(true);
  };

  // Delete student
  const handleDelete = (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this student?"
    );

    if (confirmed) {
      deleteStudent(id);
    }
  };

  // Open add form
  const openAddForm = () => {
    setEditingStudent(null);
    setShowForm(true);
  };

  // Close form
  const closeForm = () => {
    setShowForm(false);
    setEditingStudent(null);
  };

  return (
    <div className="space-y-7 text-gray-900 dark:text-white">

      {/* Page Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <p
            className="text-sm font-semibold tracking-wider"
            style={{ color: "var(--accent-color)" }}
          >
            MANAGEMENT
          </p>

          <h1 className="mt-2 text-3xl font-bold">
            Students
          </h1>

          <p className="mt-2 text-sm text-gray-500 dark:text-gray-400">
            Manage all registered student information.
          </p>
        </div>

        <button
          type="button"
          onClick={openAddForm}
          className="flex items-center gap-2 rounded-xl px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:opacity-90"
          style={{ backgroundColor: "var(--accent-color)" }}
        >
          <Icon name="plus" size={18} />
          Add Student
        </button>
      </div>

      {/* Students Table */}
      <div className="rounded-2xl border border-gray-200 bg-white p-5 shadow-sm dark:border-gray-800 dark:bg-[#1b1b1b]">

        {/* Table Header and Search */}
        <div className="flex flex-wrap items-center justify-between gap-4">

          <div>
            <h2 className="font-bold">
              All Students
            </h2>

            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
              {students.length} registered students
            </p>
          </div>

          <div className="flex w-full items-center gap-2 rounded-xl border border-gray-200 px-4 py-3 dark:border-gray-700 sm:w-80">

            <span className="text-gray-400">
              <Icon name="search" size={18} />
            </span>

            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search name or student ID..."
              className="w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
            />
          </div>
        </div>

        {/* Table */}
        <div className="mt-6 overflow-x-auto">

          <table className="w-full min-w-[850px] text-left">

            <thead>
              <tr className="border-b border-gray-200 text-xs uppercase tracking-wider text-gray-500 dark:border-gray-700">
                <th className="px-4 py-4">Student</th>
                <th className="px-4 py-4">Student ID</th>
                <th className="px-4 py-4">Contact</th>
                <th className="px-4 py-4">Course</th>
                <th className="px-4 py-4">Joining Date</th>
                <th className="px-4 py-4 text-right">Actions</th>
              </tr>
            </thead>

            <tbody>
              {filteredStudents.map((student) => (
                <tr
                  key={student.id}
                  className="border-b border-gray-100 transition hover:bg-gray-50 dark:border-gray-800 dark:hover:bg-gray-800/40"
                >
                  {/* Student Name */}
                  <td className="px-4 py-4">
                    <div className="flex items-center gap-3">

                      <div
                        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-bold text-white"
                        style={{
                          backgroundColor: "var(--accent-color)",
                        }}
                      >
                        {String(student.name || "?")
                          .charAt(0)
                          .toUpperCase()}
                      </div>

                      <span className="font-semibold">
                        {student.name}
                      </span>
                    </div>
                  </td>

                  {/* Student ID */}
                  <td className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400">
                    {student.id}
                  </td>

                  {/* Contact Details */}
                  <td className="px-4 py-4">

                    <p className="flex items-center gap-2 text-xs">
                      <span className="text-gray-400">
                        <Icon name="mail" size={14} />
                      </span>
                      {student.email || "-"}
                    </p>

                    <p className="mt-2 flex items-center gap-2 text-xs text-gray-500 dark:text-gray-400">
                      <Icon name="phone" size={14} />
                      {student.phone || "-"}
                    </p>
                  </td>

                  {/* Course */}
                  <td className="px-4 py-4 text-sm">
                    {student.course || "-"}
                  </td>

                  {/* Joining Date */}
                  <td className="px-4 py-4 text-sm text-gray-500 dark:text-gray-400">
                    {student.joiningDate || "-"}
                  </td>

                  {/* Actions */}
                  <td className="px-4 py-4">
                    <div className="flex justify-end gap-2">

                      <button
                        type="button"
                        onClick={() => handleEdit(student)}
                        title="Edit student"
                        aria-label={`Edit ${student.name}`}
                        className="rounded-lg p-2 transition hover:bg-gray-100 dark:hover:bg-gray-700"
                        style={{ color: "var(--accent-color)" }}
                      >
                        <Icon name="edit" size={17} />
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(student.id)}
                        title="Delete student"
                        aria-label={`Delete ${student.name}`}
                        className="rounded-lg p-2 text-red-500 transition hover:bg-red-50 dark:hover:bg-red-950/30"
                      >
                        <Icon name="delete" size={17} />
                      </button>

                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {/* Empty State */}
          {filteredStudents.length === 0 && (
            <div className="py-16 text-center">

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-gray-100 text-gray-400 dark:bg-gray-800">
                <Icon name="users" size={30} />
              </div>

              <p className="mt-3 font-semibold">
                No students found
              </p>

              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                {search
                  ? "Try searching with another name or student ID."
                  : "Add a student to get started."}
              </p>

            </div>
          )}
        </div>
      </div>

      {/* Add / Edit Student Form */}
      {showForm && (
        <StudentForm
          initialData={editingStudent}
          onSubmit={handleSubmit}
          onCancel={closeForm}
        />
      )}

    </div>
  );
}
