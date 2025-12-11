import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User } from '../types/lms';

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

  const login = async (email: string, password: string): Promise<boolean> => {
    const trimmedEmail = email.trim().toLowerCase();
    if (!trimmedEmail) return false;

    const role: User['role'] = trimmedEmail === 'admin@lms.com' || trimmedEmail.startsWith('admin')
      ? 'admin'
      : 'student';

    const name = trimmedEmail.split('@')[0] || 'User';
    const newUser: User = {
      id: (globalThis.crypto?.randomUUID?.() ?? String(Date.now())),
      name,
      email: trimmedEmail,
      role,
      avatar: undefined,
      createdAt: new Date(),
    };
    setUser(newUser);
    return true;
  };

  const logout = () => {
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        logout,
        isAuthenticated: !!user,
        isAdmin: user?.role === 'admin',
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
