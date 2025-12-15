
'use client';

import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { users as initialUsers } from '@/lib/data';
import type { User } from '@/lib/types';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';

interface SignupData {
  name: string;
  email: string;
  password?: string;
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

const USERS_STORAGE_KEY = 'fleetwise-users';

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [allUsers, setAllUsers] = useState<User[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const { toast } = useToast();

  useEffect(() => {
    try {
      const storedUsers = localStorage.getItem(USERS_STORAGE_KEY);
      const currentUsers = storedUsers ? JSON.parse(storedUsers) : initialUsers;
      setAllUsers(currentUsers);

      if (!storedUsers) {
        localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(initialUsers));
      }

      const storedUser = localStorage.getItem('fleetwise-user');
      if (storedUser) {
        const parsedUser = JSON.parse(storedUser);
        const userExists = currentUsers.find((u:User) => u.id === parsedUser.id);
        if(userExists) {
          // Re-sync user data from our 'database' on load, but keep avatar if it was changed
          const freshUser = {...userExists, avatarUrl: parsedUser.avatarUrl || userExists.avatarUrl};
          setUser(freshUser);
          localStorage.setItem('fleetwise-user', JSON.stringify(freshUser));
        } else {
           localStorage.removeItem('fleetwise-user');
        }
      }
    } catch (error) {
      console.error("Failed to access localStorage", error);
      localStorage.removeItem('fleetwise-user');
      localStorage.removeItem(USERS_STORAGE_KEY);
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
    const foundUser = allUsers.find(u => u.email.toLowerCase() === email.toLowerCase());
    
    if (role === 'admin') {
      if (email.toLowerCase() === 'admin@gmail.com' && adminSecretKey === process.env.NEXT_PUBLIC_ADMIN_SECRET_KEY) {
        const adminUser = allUsers.find(u => u.role === 'admin');
        if (adminUser) {
            setUser(adminUser);
            localStorage.setItem('fleetwise-user', JSON.stringify(adminUser));
            router.push('/admin');
            return true;
        }
      }
    } else if (foundUser && role === 'passenger' && foundUser.password === password) {
        setUser(foundUser);
        localStorage.setItem('fleetwise-user', JSON.stringify(foundUser));
        router.push('/dashboard');
        return true;
    }

    return false;
  };

  const signup = (data: SignupData): { success: boolean; error?: string } => {
    const existingUser = allUsers.find(u => u.email.toLowerCase() === data.email.toLowerCase());
    if (existingUser) {
      return { success: false, error: 'An account with this email already exists.' };
    }

    const newUser: User = {
      id: `user-${Date.now()}`,
      name: data.name,
      email: data.email,
      password: data.password,
      role: 'passenger', // Only passengers can sign up
      avatarUrl: `https://picsum.photos/seed/${allUsers.length + 1}/200`
    };
    
    const updatedUsers = [...allUsers, newUser];
    setAllUsers(updatedUsers);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
    window.dispatchEvent(new StorageEvent('storage', { key: USERS_STORAGE_KEY, newValue: JSON.stringify(updatedUsers) }));


    toast({
      title: "Account Created!",
      description: "Your account was created successfully. Please log in.",
    });
    router.push('/login');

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

    const updatedUsers = allUsers.map(u => u.id === user.id ? updatedUser : u);
    setAllUsers(updatedUsers);
    localStorage.setItem(USERS_STORAGE_KEY, JSON.stringify(updatedUsers));
    window.dispatchEvent(new StorageEvent('storage', { key: USERS_STORAGE_KEY, newValue: JSON.stringify(updatedUsers) }));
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
