import React, { createContext, useContext, useState, useEffect } from 'react';
import { getUserData, getAdminData } from '../services/api';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [admin, setAdmin] = useState(null);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = localStorage.getItem('token');
    const adminToken = localStorage.getItem('adminToken');
    
    if (token) {
      validateUserToken(token);
    } else if (adminToken) {
      validateAdminToken(adminToken);
    } else {
      setLoading(false);
    }
  }, []);

  const validateUserToken = async (token) => {
    try {
      const response = await getUserData(token);
      if (response.data) {
        setUser(response.data);
        setIsAuthenticated(true);
        setIsAdmin(false);
      }
    } catch (error) {
      localStorage.removeItem('token');
    } finally {
      setLoading(false);
    }
  };

  const validateAdminToken = async (token) => {
    try {
      const response = await getAdminData(token);
      if (response.data) {
        setAdmin(response.data);
        setIsAuthenticated(true);
        setIsAdmin(true);
      }
    } catch (error) {
      localStorage.removeItem('adminToken');
    } finally {
      setLoading(false);
    }
  };

  const login = (userData, token, isAdmin = false) => {
    if (isAdmin) {
      setAdmin(userData);
      localStorage.setItem('adminToken', token);
    } else {
      setUser(userData);
      localStorage.setItem('token', token);
    }
    setIsAuthenticated(true);
    setIsAdmin(isAdmin);
  };

  const logout = () => {
    setUser(null);
    setAdmin(null);
    setIsAuthenticated(false);
    setIsAdmin(false);
    localStorage.removeItem('token');
    localStorage.removeItem('adminToken');
  };

  const value = {
    user,
    admin,
    isAuthenticated,
    isAdmin,
    loading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
