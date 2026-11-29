import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

// Demo account (no backend): username "demo", password "password123"
const USERS = [{ username: 'demo', password: 'password123', name: 'Demo User' }];

export function AuthProvider({ children }) {
  // Read the saved user once so login survives a page refresh
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem('user'));
    } catch {
      return null;
    }
  });

  const login = (username, password) => {
    const found = USERS.find(
      (u) => u.username === username && u.password === password
    );
    if (!found) return false;
    const details = { username: found.username, name: found.name };
    setUser(details);
    localStorage.setItem('user', JSON.stringify(details));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <AuthContext.Provider
      value={{ user, isAuthenticated: !!user, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
