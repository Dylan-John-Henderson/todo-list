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
      // A failed request may not return JSON, so don't let parsing throw
      const data = await res.json().catch(() => ({}));

      if (res.status === 200 && data.csrfToken) {
        // Success: Update state
        setEmail(data.email || userEmail);
        setToken(data.csrfToken);
        return { success: true };
      }

      // Failure: show a friendly message without echoing server details
      return {
        success: false,
        error:
          res.status === 401 || res.status === 400
            ? 'That email and password combination is incorrect.'
            : 'We could not log you on right now. Please try again shortly.',
      };
    } catch {
      return {
        success: false,
        error:
          'Could not reach the server. Please check your internet connection.',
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
          error: 'Log off failed. Please try again.',
        };
      }
      return { success: true };
    } catch {
      return {
        success: false,
        error: 'Could not reach the server to log off.',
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
