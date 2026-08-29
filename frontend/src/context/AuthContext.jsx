import { createContext, useContext, useMemo, useState } from 'react';
import { apiRequest } from '../api/client';
import { demoUsers } from '../data/demoData';

const AuthContext = createContext(null);

const storedUsersKey = 'aurum_demo_users';

function getDemoUsers() {
  const extra = JSON.parse(localStorage.getItem(storedUsersKey) || '[]');
  return [...demoUsers, ...extra];
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => JSON.parse(localStorage.getItem('aurum_user') || 'null'));
  const [token, setToken] = useState(() => localStorage.getItem('aurum_token'));

  const saveSession = (nextUser, nextToken = `demo-token-${Date.now()}`) => {
    setUser(nextUser);
    setToken(nextToken);
    localStorage.setItem('aurum_user', JSON.stringify(nextUser));
    localStorage.setItem('aurum_token', nextToken);
  };

  const login = async ({ email, password }) => {
    try {
      const data = await apiRequest('/auth/login', { method: 'POST', body: { email, password } });
      saveSession(data.user, data.token);
      return data.user;
    } catch (apiError) {
      const found = getDemoUsers().find((u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password);
      if (!found) throw new Error('Invalid email or password. Try admin@jewel.com, staff@jewel.com or customer@jewel.com with password123.');
      const { password: _password, ...safeUser } = found;
      saveSession(safeUser);
      return safeUser;
    }
  };

  const register = async ({ name, email, phone, password }) => {
    try {
      const data = await apiRequest('/auth/register', { method: 'POST', body: { name, email, phone, password } });
      saveSession(data.user, data.token);
      return data.user;
    } catch (apiError) {
      const exists = getDemoUsers().some((u) => u.email.toLowerCase() === email.toLowerCase());
      if (exists) throw new Error('Email already registered in demo mode.');
      const newUser = { id: `u-${Date.now()}`, name, email, phone, password, role: 'customer', status: 'active' };
      const extra = JSON.parse(localStorage.getItem(storedUsersKey) || '[]');
      localStorage.setItem(storedUsersKey, JSON.stringify([...extra, newUser]));
      const { password: _password, ...safeUser } = newUser;
      saveSession(safeUser);
      return safeUser;
    }
  };

  const updateProfile = (payload) => {
    const updated = { ...user, ...payload };
    saveSession(updated, token);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('aurum_user');
    localStorage.removeItem('aurum_token');
  };

  const value = useMemo(() => ({ user, token, isLoggedIn: Boolean(user), login, register, logout, updateProfile }), [user, token]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
