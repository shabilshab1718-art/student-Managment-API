
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const StudentContext = createContext(null);

const defaultSettings = {
  instituteName: "StudentHub Institute",
  courseName: "React JS",
};

const getToday = () => {
  const date = new Date();
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

export function StudentProvider({ children }) {
  const [students, setStudents] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("students")) || [];
    } catch {
      return [];
    }
  });

  const [attendance, setAttendance] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("attendance")) || {};
    } catch {
      return {};
    }
  });

  const [settings, setSettings] = useState(() => {
    try {
      return {
        ...defaultSettings,
        ...JSON.parse(localStorage.getItem("studentSettings")),
      };
    } catch {
      return { ...defaultSettings };
    }
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("attendance", JSON.stringify(attendance));
  }, [attendance]);

  useEffect(() => {
    localStorage.setItem("studentSettings", JSON.stringify(settings));
  }, [settings]);

  // Add student
  const addStudent = (student) => {
    setStudents((prev) => [...prev, student]);
  };

  // Edit student
  const updateStudent = (id, updatedData) => {
    setStudents((prev) =>
      prev.map((student) =>
        student.id === id
          ? { ...student, ...updatedData }
          : student
      )
    );
  };

  // Delete student and their attendance
  const deleteStudent = (id) => {
    setStudents((prev) =>
      prev.filter((student) => student.id !== id)
    );

    setAttendance((prev) => {
      const updated = {};

      Object.entries(prev).forEach(([date, records]) => {
        const remaining = { ...records };
        delete remaining[id];

        if (Object.keys(remaining).length > 0) {
          updated[date] = remaining;
        }
      });

      return updated;
    });
  };

  // Mark or update attendance
  const setStudentAttendance = (date, studentId, status) => {
    setAttendance((prev) => ({
      ...prev,
      [date]: {
        ...(prev[date] || {}),
        [studentId]: status,
      },
    }));
  };

  // Update institute settings
  const updateSettings = (data) => {
    setSettings((prev) => ({
      ...prev,
      ...data,
    }));
  };

  // Reset only attendance records
  const resetAttendance = () => {
    setAttendance({});
  };

  const getAttendanceForDate = (date) => {
    return attendance[date] || {};
  };

  const getStudentAttendanceSummary = (studentId) => {
    let present = 0;
    let absent = 0;

    Object.values(attendance).forEach((records) => {
      if (records[studentId] === "Present") present++;
      if (records[studentId] === "Absent") absent++;
    });

    const total = present + absent;

    return {
      present,
      absent,
      total,
      percentage: total
        ? Math.round((present / total) * 100)
        : 0,
    };
  };

  return (
    <StudentContext.Provider
      value={{
        students,
        attendance,
        settings,
        addStudent,
        updateStudent,
        deleteStudent,
        setStudentAttendance,
        updateSettings,
        resetAttendance,
        getAttendanceForDate,
        getStudentAttendanceSummary,
        getToday,
      }}
    >
      {children}
    </StudentContext.Provider>
  );
}

export function useStudents() {
  const context = useContext(StudentContext);

  if (!context) {
    throw new Error("useStudents must be used inside StudentProvider");
  }

  return context;
}
