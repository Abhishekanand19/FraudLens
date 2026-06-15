import React, { createContext, useContext, useState, useEffect } from "react";

export interface User {
  id: string;
  email: string;
  role: "administrator" | "analyst" | "auditor";
  name: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  token: string | null;
  login: (email: string, role: string, name: string, token: string) => void;
  logout: () => void;
  isLoading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Check local storage for existing session
    const savedToken = localStorage.getItem("fl_token");
    const savedUser = localStorage.getItem("fl_user");
    
    if (savedToken && savedUser) {
      setToken(savedToken);
      setUser(JSON.parse(savedUser));
    } else {
      // Default mock analyst user for quick login/demo bypass
      const mockUser: User = {
        id: "usr_1001",
        email: "analyst@nationalbank.com",
        role: "analyst",
        name: "Sarah Jenkins"
      };
      setUser(mockUser);
      setToken("mock-jwt-token-xyz-12345");
    }
    setIsLoading(false);
  }, []);

  const login = (email: string, role: string, name: string, userToken: string) => {
    const newUser: User = {
      id: `usr_${Math.floor(Math.random() * 9000) + 1000}`,
      email,
      role: role as any,
      name
    };
    setUser(newUser);
    setToken(userToken);
    localStorage.setItem("fl_token", userToken);
    localStorage.setItem("fl_user", JSON.stringify(newUser));
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("fl_token");
    localStorage.removeItem("fl_user");
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!token,
        token,
        login,
        logout,
        isLoading
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
