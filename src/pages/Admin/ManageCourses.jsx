import { Link, Navigate } from "react-router";
import { useState } from "react";
import { getApiErrorMessage, useAuth } from "../../context/AuthProvider";
import { useCursos } from "../../context/CursosProvider";
import axiosClient from "../../utils/axios-client";

function ManageCourses() {
  const { isAdmin } = useAuth();
  const { cursos, loading, error, loadCursos } = useCursos();
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [actionError, setActionError] = useState("");

  if (!isAdmin) return <Navigate to="/" replace />;
  if (loading) return <p className="status-message">Carregando cursos...</p>;

  function startEditing(curso) {
    setEditingId(curso.id);
    setEditValues({
      titulo: curso.titulo,
      descricao: curso.descricao,
      ativo: Boolean(curso.ativo),
    });
    setActionError("");
  }

  function cancelEditing() {
    setEditingId(null);
    setEditValues(null);
  }

  function updateEditValue(event) {
    const { name, value, checked, type } = event.target;
    setEditValues((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  }

  async function saveCourse(event, curso) {
    event.preventDefault();
    setSaving(true);
    setActionError("");

    try {
      await axiosClient.put(`/cursos/${curso.id}`, editValues);
      cancelEditing();
      await loadCursos();
    } catch (requestError) {
      setActionError(getApiErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  }

  async function deleteCourse(curso) {
    if (!window.confirm(`Deseja excluir o curso "${curso.titulo}"?`)) return;

    setDeletingId(curso.id);
    setActionError("");
    try {
      await axiosClient.delete(`/cursos/${curso.id}`);
      if (editingId === curso.id) cancelEditing();
      await loadCursos();
    } catch (requestError) {
      setActionError(getApiErrorMessage(requestError));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="admin-cursos">
      <div className="admin-cursos-heading">
        <div>
          <h1>Gerenciar cursos</h1>
          <p>Consulte os cursos cadastrados na plataforma.</p>
        </div>
        <Link className="btn" to="/gerenciar/cursos/novo">Criar curso</Link>
      </div>
      {error ? (
        <div className="status-message" role="alert">
          <p>{error}</p>
          <button className="btn" type="button" onClick={() => void loadCursos()}>
            Tentar novamente
          </button>
        </div>
      ) : cursos.length === 0 ? (
        <p className="status-message">Nenhum curso cadastrado.</p>
      ) : (
        <div className="modulos-tabela-wrapper">
          {actionError && <p className="form-error" role="alert">{actionError}</p>}
          <table className="modulos-tabela">
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Curso</th>
                <th scope="col">Descrição</th>
                <th scope="col">Status</th>
                <th scope="col">Ações</th>
              </tr>
            </thead>
            <tbody>
              {cursos.map((curso) => (
                <tr key={curso.id}>
                  {editingId === curso.id ? (
                    <td colSpan={5}>
                      <form
                        className="modulo-edit-form"
                        onSubmit={(event) => saveCourse(event, curso)}
                      >
                        <label>
                          Título
                          <input
                            name="titulo"
                            value={editValues.titulo}
                            onChange={updateEditValue}
                            minLength={5}
                            required
                          />
                        </label>
                        <label>
                          Descrição
                          <textarea
                            name="descricao"
                            value={editValues.descricao}
                            onChange={updateEditValue}
                            maxLength={500}
                            required
                          />
                        </label>
                        <label className="curso-ativo-label">
                          <input
                            type="checkbox"
                            name="ativo"
                            checked={editValues.ativo}
                            onChange={updateEditValue}
                          />
                          Curso ativo
                        </label>
                        <div className="modulo-acoes">
                          <button className="btn" type="submit" disabled={saving}>
                            {saving ? "Salvando..." : "Salvar"}
                          </button>
                          <button
                            className="modulo-action-button"
                            type="button"
                            onClick={cancelEditing}
                            disabled={saving}
                          >
                            Cancelar
                          </button>
                        </div>
                      </form>
                    </td>
                  ) : (
                    <>
                      <td>{curso.id}</td>
                      <th scope="row">
                        <Link className="admin-course-link" to={`/curso/${curso.id}`}>
                          {curso.titulo}
                        </Link>
                      </th>
                      <td>{curso.descricao}</td>
                      <td>{curso.ativo ? "Ativo" : "Inativo"}</td>
                      <td>
                        <div className="modulo-acoes">
                          <button
                            className="btn"
                            type="button"
                            onClick={() => startEditing(curso)}
                            disabled={deletingId === curso.id}
                          >
                            Editar
                          </button>
                          <button
                            className="modulo-action-button modulo-action-button-danger"
                            type="button"
                            onClick={() => deleteCourse(curso)}
                            disabled={deletingId === curso.id}
                          >
                            {deletingId === curso.id ? "Excluindo..." : "Excluir"}
                          </button>
                        </div>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default ManageCourses;
