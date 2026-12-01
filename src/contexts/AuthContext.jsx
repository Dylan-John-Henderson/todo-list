/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from 'react';

// Create the context
const AuthContext = createContext();

// Custom hook with error checking
export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

export function AuthProvider({ children }) {
  // State for authentication
  const [email, setEmail] = useState('');
  const [token, setToken] = useState('');

  const login = async (userEmail, password) => {
    try {
      const options = {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: userEmail, password }),
        credentials: 'include',
      };

      const res = await fetch('/api/users/logon', options);
      const data = await res.json();

      if (res.status === 200 && data.csrfToken) {
        // Success: Update state
        setEmail(data.email || userEmail);
        setToken(data.csrfToken);
        return { success: true };
      } else {
        // Failure: Return error
        return {
          success: false,
          error: `Authentication failed: ${data?.message}`,
        };
      }
    } catch {
      return {
        success: false,
        error: 'Network error during login',
      };
    }
  };

  const logout = async () => {
    // No token: just clear local state
    if (!token) {
      setEmail('');
      setToken('');
      return { success: true };
    }

    try {
      const res = await fetch('/api/users/logoff', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'X-CSRF-TOKEN': token,
        },
        credentials: 'include',
      });

      if (!res.ok) {
        return {
          success: false,
          error: `Logoff failed with status ${res.status}`,
        };
      }
      return { success: true };
    } catch {
      return {
        success: false,
        error: 'Network error during logoff',
      };
    } finally {
      // Clear state always, whether the API call succeeded or failed
      setEmail('');
      setToken('');
    }
  };

  // Context value object
  const value = {
    email,
    token,
    isAuthenticated: !!token,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
