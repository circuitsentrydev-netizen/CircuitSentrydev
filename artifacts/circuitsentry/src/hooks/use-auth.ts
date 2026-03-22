import { useState, useEffect } from 'react';

export function useAuth() {
  const [token, setToken] = useState<string | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const savedToken = localStorage.getItem('cs_admin_token');
    if (savedToken) {
      setToken(savedToken);
    }
    setIsLoaded(true);
  }, []);

  const login = (newToken: string) => {
    localStorage.setItem('cs_admin_token', newToken);
    setToken(newToken);
  };

  const logout = () => {
    localStorage.removeItem('cs_admin_token');
    setToken(null);
  };

  return { token, login, logout, isAuthenticated: !!token, isLoaded };
}
