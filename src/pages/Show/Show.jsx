
import { Link, useParams } from "react-router";
import { useEffect, useState } from "react";
import { getApiErrorMessage, useAuth } from "../../context/AuthProvider";
import axiosClient from "../../utils/axios-client";
import CursosTable from "../../components/CursosTable";

function CursoDetails({ id }) {
  const { user, token } = useAuth();
  const [curso, setCurso] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [enrolling, setEnrolling] = useState(false);
  const [enrollmentMessage, setEnrollmentMessage] = useState("");
  const [enrollmentError, setEnrollmentError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadCurso() {
      try {
        const { data } = await axiosClient.get(`/cursos/${id}`);
        const loadedCurso = data.data;
        if (
          !loadedCurso ||
          !Array.isArray(loadedCurso.modulos) ||
          !Array.isArray(loadedCurso.inscricoes)
        ) {
          throw new Error("A resposta do curso não contém módulos e inscrições.");
        }
        if (active) setCurso(loadedCurso);
      } catch (requestError) {
        if (active) setError(getApiErrorMessage(requestError));
      } finally {
        if (active) setLoading(false);
      }
    }

    loadCurso();

    return () => {
      active = false;
    };
  }, [id]);

  if (error) return <p className="status-message" role="alert">{error}</p>;
  if (loading || !curso) return <p className="status-message">Carregando curso...</p>;

  const canEnroll = Boolean(
    token && user && user.id !== undefined && user.id !== null && !user.is_admin,
  );
  const currentEnrollment = canEnroll
    ? curso.inscricoes.find(
        (inscricao) =>
          String(inscricao.user_id) === String(user.id) && Boolean(inscricao.ativo),
      )
    : null;

  async function handleEnrollment() {
    setEnrolling(true);
    setEnrollmentMessage("");
    setEnrollmentError("");

    try {
      const { data } = await axiosClient.post("/inscricao", {
        user_id: user.id,
        curso_id: curso.id,
        ativo: true,
      });
      if (!data.data?.id) {
        throw new Error("A resposta do servidor não contém a inscrição criada.");
      }
      setCurso((currentCurso) => ({
        ...currentCurso,
        inscricoes: [...currentCurso.inscricoes, data.data],
      }));
      setEnrollmentMessage(data.message || "Inscrição realizada com sucesso.");
    } catch (requestError) {
      setEnrollmentError(getApiErrorMessage(requestError));
    } finally {
      setEnrolling(false);
    }
  }

  async function handleUnenrollment() {
    if (!currentEnrollment) return;

    setEnrolling(true);
    setEnrollmentMessage("");
    setEnrollmentError("");

    try {
      const { data } = await axiosClient.delete(`/inscricao/${currentEnrollment.id}`);
      setCurso((currentCurso) => ({
        ...currentCurso,
        inscricoes: currentCurso.inscricoes.filter(
          (inscricao) => inscricao.id !== currentEnrollment.id,
        ),
      }));
      setEnrollmentMessage(data.message || "Inscrição cancelada com sucesso.");
    } catch (requestError) {
      setEnrollmentError(getApiErrorMessage(requestError));
    } finally {
      setEnrolling(false);
    }
  }

  return (
    <>
      <article className="curso-detalhe">
        <h1>{curso.titulo}</h1>
        <p>{curso.descricao}</p>
        <p className="curso-status">
          {curso.ativo ? "Curso disponível" : "Curso indisponível"}
        </p>
        {canEnroll && (
          <div className="inscricao-area">
            <button
              className={`btn${currentEnrollment ? " btn-desinscrever" : ""}`}
              type="button"
              onClick={currentEnrollment ? handleUnenrollment : handleEnrollment}
              disabled={enrolling}
            >
              {enrolling
                ? currentEnrollment ? "Desinscrevendo..." : "Inscrevendo..."
                : currentEnrollment ? "Desinscrever-se" : "Inscrever-se"}
            </button>
            {enrollmentMessage && (
              <p className="form-success" role="status">{enrollmentMessage}</p>
            )}
            {enrollmentError && (
              <p className="form-error" role="alert">{enrollmentError}</p>
            )}
          </div>
        )}
        <Link className="voltar-link" to="/#cursos">Voltar aos cursos</Link>
      </article>
      <CursosTable cursoId={curso.id} modulos={curso.modulos} />
    </>
  );
}

function Show() {
  const { id } = useParams();
  return <CursoDetails key={id} id={id} />;
}

export default Show;
