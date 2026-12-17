import { Navigate, useNavigate, Link } from "react-router";
import { useState } from "react";
import { getApiErrorMessage, useAuth } from "../../context/AuthProvider";
import { useCursos } from "../../context/CursosProvider";
import axiosClient from "../../utils/axios-client";

function CreateCourse() {
  const { isAdmin } = useAuth();
  const { loadCursos } = useCursos();
  const navigate = useNavigate();
  const [form, setForm] = useState({ titulo: "", descricao: "", ativo: true });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  if (!isAdmin) return <Navigate to="/" replace />;

  function updateField(event) {
    const { name, value, checked, type } = event.target;
    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await axiosClient.post("/cursos", form);
      await loadCursos();
      navigate("/gerenciar");
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="admin-cursos">
      <section className="form-panel">
        <h1>Criar curso</h1>
        <p>Preencha os dados para cadastrar um novo curso.</p>
        {error && <p className="form-error" role="alert">{error}</p>}
        <form className="app-form" onSubmit={handleSubmit}>
          <label htmlFor="curso-titulo">Título</label>
          <input
            id="curso-titulo"
            name="titulo"
            value={form.titulo}
            onChange={updateField}
            minLength={5}
            required
          />
          <label htmlFor="curso-descricao">Descrição</label>
          <textarea
            id="curso-descricao"
            name="descricao"
            value={form.descricao}
            onChange={updateField}
            maxLength={500}
            required
          />
          <label className="curso-ativo-label">
            <input
              type="checkbox"
              name="ativo"
              checked={form.ativo}
              onChange={updateField}
            />
            Curso ativo
          </label>
          <div className="modulo-acoes">
            <button className="btn" type="submit" disabled={submitting}>
              {submitting ? "Criando..." : "Criar curso"}
            </button>
            <Link className="modulo-action-button" to="/gerenciar">Cancelar</Link>
          </div>
        </form>
      </section>
    </section>
  );
}

export default CreateCourse;
