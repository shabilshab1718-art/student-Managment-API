
import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("studenthub_user")) || null;
    } catch {
      return null;
    }
  });

  const getUsers = () => {
    try {
      return JSON.parse(localStorage.getItem("studenthub_users")) || [];
    } catch {
      return [];
    }
  };

  // REGISTER
  const register = (formData) => {
    const users = getUsers();

    const email = formData.email.trim().toLowerCase();

    const existingUser = users.find(
      (item) => item.email.toLowerCase() === email
    );

    if (existingUser) {
      return {
        success: false,
        message: "Email already exists!",
      };
    }

    const newUser = {
      id: Date.now(),
      name: formData.name.trim(),
      email,
      password: formData.password,
    };

    const updatedUsers = [...users, newUser];

    localStorage.setItem(
      "studenthub_users",
      JSON.stringify(updatedUsers)
    );

    const loggedInUser = {
      id: newUser.id,
      name: newUser.name,
      email: newUser.email,
    };

    localStorage.setItem(
      "studenthub_user",
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);

    return {
      success: true,
      message: "Registration successful!",
    };
  };

  // LOGIN
  const login = (email, password) => {
    const users = getUsers();

    const foundUser = users.find(
      (item) =>
        item.email === email.trim().toLowerCase() &&
        item.password === password
    );

    if (!foundUser) {
      return {
        success: false,
        message: "Invalid email or password!",
      };
    }

    const loggedInUser = {
      id: foundUser.id,
      name: foundUser.name,
      email: foundUser.email,
    };

    localStorage.setItem(
      "studenthub_user",
      JSON.stringify(loggedInUser)
    );

    setUser(loggedInUser);

    return {
      success: true,
      message: "Login successful!",
    };
  };

  // LOGOUT
  const logout = () => {
    localStorage.removeItem("studenthub_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        register,
        login,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// CUSTOM HOOK
export function useAuth() {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error(
      "useAuth must be used inside AuthProvider"
    );
  }

  return context;
}
