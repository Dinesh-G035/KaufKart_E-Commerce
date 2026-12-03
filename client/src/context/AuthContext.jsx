import { createContext, useContext, useCallback } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import toast from 'react-hot-toast';

export const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useLocalStorage('shopkart-user', null);

  const login = useCallback((email, password) => {
    if (!email || !password) {
      toast.error('Please fill in all fields');
      return false;
    }
    const userData = {
      id: 1,
      name: email.split('@')[0],
      email,
      avatar: null,
    };
    setUser(userData);
    toast.success(`Welcome back, ${userData.name}!`);
    return true;
  }, [setUser]);

  const signup = useCallback((name, email, password) => {
    if (!name || !email || !password) {
      toast.error('Please fill in all fields');
      return false;
    }
    const userData = {
      id: Date.now(),
      name,
      email,
      avatar: null,
    };
    setUser(userData);
    toast.success(`Welcome, ${name}! Account created.`);
    return true;
  }, [setUser]);

  const logout = useCallback(() => {
    setUser(null);
    toast.success('Logged out successfully');
  }, [setUser]);

  const updateProfile = useCallback((updatedData) => {
    if (!user) {
      toast.error('No user found');
      return false;
    }
    const updatedUser = {
      ...user,
      ...updatedData,
    };
    setUser(updatedUser);
    return true;
  }, [user, setUser]);

  return (
    <AuthContext.Provider value={{ user, login, signup, logout, updateProfile, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuthContext = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuthContext must be used within an AuthProvider');
  }
  return context;
};
