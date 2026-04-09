"use client";

import React, { createContext, useContext, useState, useEffect, useRef } from "react";
import { User, db } from "@/lib/store";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";

interface AuthContextType {
  user: User | null;
  login: (email: string, voterId: string) => Promise<{ user: User | null; error?: string }>;
  register: (name: string, email: string, voterId: string, role: "voter" | "admin") => Promise<User>;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const INACTIVITY_LIMIT = 5 * 60 * 1000; // 5 minutes

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();
  const { toast } = useToast();
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const logout = React.useCallback(() => {
    setUser(null);
    localStorage.removeItem("voterlink_session");
    router.push("/login");
  }, [router]);

  const resetTimer = React.useCallback(() => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    if (user) {
      timeoutRef.current = setTimeout(() => {
        toast({
          title: "Session Timeout",
          description: "You have been logged out due to inactivity.",
          variant: "destructive"
        });
        logout();
      }, INACTIVITY_LIMIT);
    }
  }, [user, logout, toast]);

  useEffect(() => {
    const session = localStorage.getItem("voterlink_session");
    if (session) {
      setUser(JSON.parse(session));
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    if (user) {
      resetTimer();
      const events = ['mousedown', 'mousemove', 'keypress', 'scroll', 'touchstart'];
      events.forEach(event => window.addEventListener(event, resetTimer));
      return () => {
        events.forEach(event => window.removeEventListener(event, resetTimer));
        if (timeoutRef.current) clearTimeout(timeoutRef.current);
      };
    }
  }, [user, resetTimer]);

  const login = async (email: string, voterId: string) => {
    const users = db.getUsers();
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!foundUser) {
      return { user: null, error: "Account not found." };
    }

    if (foundUser.isLocked) {
      return { user: null, error: "Account locked due to multiple failed attempts. Please contact admin." };
    }

    if (foundUser.voterId.toUpperCase() === voterId.toUpperCase()) {
      // Success
      db.updateUser(foundUser.id, { failedAttempts: 0 });
      const updatedUser = { ...foundUser, failedAttempts: 0 };
      setUser(updatedUser);
      localStorage.setItem("voterlink_session", JSON.stringify(updatedUser));
      return { user: updatedUser };
    } else {
      // Failure
      const newAttempts = (foundUser.failedAttempts || 0) + 1;
      const isLocked = newAttempts >= 3;
      db.updateUser(foundUser.id, { failedAttempts: newAttempts, isLocked });
      
      if (isLocked) {
        return { user: null, error: "Too many failed attempts. Your account has been locked." };
      }
      return { user: null, error: `Invalid Voter ID. ${3 - newAttempts} attempts remaining.` };
    }
  };

  const register = async (name: string, email: string, voterId: string, role: "voter" | "admin") => {
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name,
      email,
      voterId: voterId.toUpperCase(),
      role,
      failedAttempts: 0,
      isLocked: false
    };
    db.addUser(newUser);
    setUser(newUser);
    localStorage.setItem("voterlink_session", JSON.stringify(newUser));
    return newUser;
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