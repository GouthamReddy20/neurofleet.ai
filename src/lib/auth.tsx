'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { users } from '@/lib/data';
import type { User } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';

interface SignupData {
  name: string;
  email: string;
  role: 'passenger' | 'admin';
  password?: string;
  adminSecretKey?: string;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password?: string, role?: 'passenger' | 'admin', adminSecretKey?: string) => boolean;
  signup: (data: SignupData) => { success: boolean; error?: string };
  logout: () => void;
  updateUser: (newDetails: Partial<User>) => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem('fleetwise-user');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        const userExists = users.find(u => u.id === parsedUser.id);
        if(userExists) {
          // Use the stored user data, as it might have been updated
          setUser(parsedUser);
        } else {
           localStorage.removeItem('fleetwise-user');
        }
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem('fleetwise-user');
    } finally {
      setLoading(false);
    }
  }, []);
  
  useEffect(() => {
    if (loading) return;

    const publicPaths = ['/', '/login', '/signup'];
    const pathIsPublic = publicPaths.includes(pathname);

    if (!user && !pathIsPublic) {
      router.push('/login');
    } else if (user) {
      if (pathname.startsWith('/admin') && user.role !== 'admin') {
        router.push('/dashboard');
      } else if (pathname.startsWith('/dashboard') && user.role === 'admin') {
        router.push('/admin');
      } else if (pathIsPublic) {
        if (user.role === 'admin') {
          router.push('/admin');
        } else {
          router.push('/dashboard');
        }
      }
    }
  }, [user, loading, pathname, router]);


  const login = (email: string, password?: string, role?: 'passenger' | 'admin', adminSecretKey?: string): boolean => {
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.role === role);
    
    if (foundUser) {
      if (role === 'admin') {
        // For admin, only check secret key. The value "123456" is a placeholder.
        if (adminSecretKey === '123456') {
          setUser(foundUser);
          localStorage.setItem('fleetwise-user', JSON.stringify(foundUser));
          router.push('/admin');
          return true;
        }
      } else if (foundUser.password === password) {
          // For passenger, check password.
          setUser(foundUser);
          localStorage.setItem('fleetwise-user', JSON.stringify(foundUser));
          router.push('/dashboard');
          return true;
      }
    }
    return false;
  };

  const signup = (data: SignupData): { success: boolean; error?: string } => {
    const existingUser = users.find(u => u.email.toLowerCase() === data.email.toLowerCase());
    if (existingUser) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: data.name,
      email: data.email,
      password: data.password,
      role: 'passenger', // Only passengers can sign up
      avatarUrl: `https://picsum.photos/seed/${users.length + 1}/200`
    };

    // Add user to our mock database
    users.push(newUser);

    // Automatically log in the new user
    setUser(newUser);
    localStorage.setItem('fleetwise-user', JSON.stringify(newUser));
    router.push('/dashboard');

    return { success: true };
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('fleetwise-user');
    router.push('/login');
  };

  const updateUser = (newDetails: Partial<User>) => {
    if (!user) return;

    const updatedUser = { ...user, ...newDetails };
    setUser(updatedUser);
    localStorage.setItem('fleetwise-user', JSON.stringify(updatedUser));

    // Also update the in-memory 'database' for this session
    const userIndex = users.findIndex(u => u.id === user.id);
    if (userIndex !== -1) {
      users[userIndex] = updatedUser;
    }
  };

  const value = { user, login, signup, logout, updateUser, loading };

  if(loading) {
    return <div className="w-full h-screen flex items-center justify-center">
      <Skeleton className="w-1/2 h-1/2" />
    </div>
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === null) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
