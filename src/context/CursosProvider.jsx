/* eslint-disable react-refresh/only-export-components */
import { createContext, useCallback, useContext, useEffect, useState } from "react";
import axiosClient from "../utils/axios-client";
import { getApiErrorMessage } from "./AuthProvider";

const CursosContext = createContext(null);

export function useCursos() {
  const context = useContext(CursosContext);
  if (!context) throw new Error("useCursos deve ser usado dentro de CursosProvider.");
  return context;
}

function requestCursos() {
  return axiosClient.get("/cursos").then(({ data }) => data.data);
}

export function CursosProvider({ children }) {
  const [cursos, setCursos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadCursos = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      setCursos(await requestCursos());
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setLoading(false);
    }
  }, []);

  const loadCursoById = useCallback(async (id) => {
    const cachedCurso = cursos.find((curso) => String(curso.id) === String(id));
    if (cachedCurso) return cachedCurso;

    const { data } = await axiosClient.get(`/cursos/${id}`);
    return data.data;
  }, [cursos]);

  useEffect(() => {
    let active = true;
    requestCursos()
      .then((loadedCursos) => {
         if (active)setCursos(loadedCursos);
      })
      .catch((requestError) => {
        if (active) setError(getApiErrorMessage(requestError));
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  return (
    <CursosContext.Provider value={{ cursos, loading, error, loadCursos, loadCursoById }}>
      {children}
    </CursosContext.Provider>
  );
}
