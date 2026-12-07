import React, { createContext, useContext } from 'react';

// Site público estático: não há login nem configuração remota para carregar.
const valor = {
  user: null,
  isAuthenticated: false,
  isLoadingAuth: false,
  isLoadingPublicSettings: false,
  authError: null,
  appPublicSettings: null,
  logout: () => {},
  navigateToLogin: () => {},
  checkAppState: () => {},
};

const AuthContext = createContext(valor);

export const AuthProvider = ({ children }) => (
  <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
);

export const useAuth = () => useContext(AuthContext);
