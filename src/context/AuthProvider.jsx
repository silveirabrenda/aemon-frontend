/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useState } from "react";
import axiosClient from "../utils/axios-client";

const AuthContext = createContext(null);
const TOKEN_KEY = "aemon_access_token";
const USER_KEY = "aemon_current_user";

export function getApiErrorMessage(error) {
  const responseData = error.response?.data;
  const validationErrors = responseData?.errors;

  if (validationErrors) {
    return Object.values(validationErrors).flat().join(" ");
  }

  if (responseData?.message) return responseData.message;
  if (!error.response) {
    return error.isAxiosError
      ? "Não foi possível conectar ao servidor. Tente novamente."
      : error.message || "Não foi possível concluir a solicitação. Tente novamente.";
  }
  return "Não foi possível concluir a solicitação. Tente novamente.";
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth deve ser usado dentro de AuthProvider.");
  return context;
}

function readStoredUser() {
  const savedUser = localStorage.getItem(USER_KEY);
  if (!savedUser) return null;

  try {
    return JSON.parse(savedUser);
  } catch {
    localStorage.removeItem(USER_KEY);
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(readStoredUser);

  const login = useCallback(async ({ email, password }) => {
    const { data } = await axiosClient.post("/tokens/login", { email, password });
    const accessToken = data.token;
    const authenticatedUser = data.data;

    if (!accessToken || !authenticatedUser) {
      throw new Error("A resposta do servidor não contém os dados da sessão.");
    }

    localStorage.setItem(TOKEN_KEY, accessToken);
    localStorage.setItem(USER_KEY, JSON.stringify(authenticatedUser));
    setToken(accessToken);
    setUser(authenticatedUser);
    return authenticatedUser;
  }, []);

  const register = useCallback(async ({ name, email, password }) => {
    const { data } = await axiosClient.post("/users", {
      name,
      email,
      password,
      is_admin: false,
    });

    return data.data;
  }, []);

  const logout = useCallback(async () => {
    if (token) await axiosClient.post("/tokens/logout");

    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }, [token]);

  const isAdmin = Boolean(user?.is_admin);
  const isAuthenticated = Boolean(token && user);

  return (
    <AuthContext.Provider
      value={{ user, token, isAdmin, isAuthenticated, login, register, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}
