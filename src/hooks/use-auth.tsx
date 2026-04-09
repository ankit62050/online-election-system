"use client";

import React, { createContext, useContext, useState, useEffect } from "react";
import { User, db } from "@/lib/store";
import { useRouter } from "next/navigation";

interface AuthContextType {
  user: User | null;
  login: (email: string, voterId: string) => Promise<User | null>;
  register: (name: string, email: string, voterId: string, role: "voter" | "admin") => Promise<User>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    const session = localStorage.getItem("voterlink_session");
    if (session) {
      setUser(JSON.parse(session));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, voterId: string) => {
    const users = db.getUsers();
    // Normalize inputs for comparison
    const foundUser = users.find(
      u => u.email.toLowerCase() === email.toLowerCase() && 
           u.voterId.toUpperCase() === voterId.toUpperCase()
    );
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem("voterlink_session", JSON.stringify(foundUser));
      return foundUser;
    }
    return null;
  };

  const register = async (name: string, email: string, voterId: string, role: "voter" | "admin") => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      voterId: voterId.toUpperCase(),
      role
    };
    db.addUser(newUser);
    setUser(newUser);
    localStorage.setItem("voterlink_session", JSON.stringify(newUser));
    return newUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("voterlink_session");
    router.push("/");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
