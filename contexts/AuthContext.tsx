import React, { createContext, useContext, useEffect, useState } from 'react';
import { AuthContextType, User } from '../types';
import {
    clearCurrentUser,
    getCurrentUser,
    getUserByEmail,
    saveUser,
    setCurrentUser
} from '../utils/storage';

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadUser();
  }, []);

  const loadUser = async () => {
    setIsLoading(true);
    const currentUser = await getCurrentUser();
    setUser(currentUser);
    setIsLoading(false);
  };

  const register = async (email: string, username: string, password: string): Promise<boolean> => {
    try {
      const existingUser = await getUserByEmail(email);
      if (existingUser) {
        return false; // User already exists
      }

      const newUser: User = {
        id: Date.now().toString(),
        email,
        username,
        password, // In production, this should be hashed
      };

      const saved = await saveUser(newUser);
      if (saved) {
        await setCurrentUser(newUser.id);
        setUser(newUser);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    }
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      const user = await getUserByEmail(email);
      if (user && user.password === password) {
        await setCurrentUser(user.id);
        setUser(user);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = async (): Promise<void> => {
    await clearCurrentUser();
    setUser(null);
  };

  const updateProfile = async (email: string, username: string, password: string): Promise<boolean> => {
    try {
      if (!user) return false;

      const updatedUser: User = {
        ...user,
        email,
        username,
        password,
      };

      const saved = await saveUser(updatedUser);
      if (saved) {
        setUser(updatedUser);
        return true;
      }
      return false;
    } catch (error) {
      console.error('Update profile error:', error);
      return false;
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, updateProfile, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
