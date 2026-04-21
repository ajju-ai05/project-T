import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    // Check if token exists in localStorage
    const token = localStorage.getItem('jwt_token');
    if (token) {
      // Mock validation
      if (token === 'mock-jwt-token-123') {
        setUser({ username: 'TypistMaster' });
      } else {
        localStorage.removeItem('jwt_token');
      }
    }
  }, []);

  const login = async (username, password) => {
    // Mock API Call delay
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (username && password) {
          const mockToken = 'mock-jwt-token-123';
          localStorage.setItem('jwt_token', mockToken);
          setUser({ username });
          resolve({ success: true });
        } else {
          reject(new Error('Invalid credentials'));
        }
      }, 800);
    });
  };

  const logout = () => {
    localStorage.removeItem('jwt_token');
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
