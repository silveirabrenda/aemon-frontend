import { useState } from "react";
import { getApiErrorMessage, useAuth } from "../context/AuthProvider";
import axiosClient from "../utils/axios-client";

function CursosTable({ cursoId, modulos: cursoModulos = [] }) {
  const { isAdmin } = useAuth();
  const [modulos, setModulos] = useState(cursoModulos);
  const [editingId, setEditingId] = useState(null);
  const [editValues, setEditValues] = useState(null);
  const [creating, setCreating] = useState(false);
  const [creatingModule, setCreatingModule] = useState(false);
  const [newModule, setNewModule] = useState({ titulo: "", descricao: "", conteudo: "" });
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");

  const modulosDoCurso = modulos.filter(
    (modulo) => String(modulo.curso_id) === String(cursoId),
  );

  function startEditing(modulo) {
    setEditingId(modulo.id);
    setEditValues({
      titulo: modulo.titulo,
      descricao: modulo.descricao,
      conteudo: modulo.conteudo,
    });
    setError("");
  }

  function cancelEditing() {
    setEditingId(null);
    setEditValues(null);
  }

  function updateEditValue(event) {
    const { name, value } = event.target;
    setEditValues((current) => ({ ...current, [name]: value }));
  }

  function updateNewModule(event) {
    const { name, value } = event.target;
    setNewModule((current) => ({ ...current, [name]: value }));
  }

  async function createModule(event) {
    event.preventDefault();
    setCreatingModule(true);
    setError("");

    try {
      const { data } = await axiosClient.post("/modulos", {
        curso_id: cursoId,
        ...newModule,
      });
      if (!data.data) {
        throw new Error("A resposta do servidor não contém o módulo criado.");
      }
      setModulos((current) => [...current, data.data]);
      setNewModule({ titulo: "", descricao: "", conteudo: "" });
      setCreating(false);
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setCreatingModule(false);
    }
  }

  async function saveModule(event, modulo) {
    event.preventDefault();
    setSaving(true);
    setError("");

    try {
      const { data } = await axiosClient.put(`/modulos/${modulo.id}`, {
        curso_id: modulo.curso_id,
        ...editValues,
      });
      const updatedModule = data.data;
      if (!updatedModule) {
        throw new Error("A resposta do servidor não contém o módulo atualizado.");
      }
      setModulos((current) =>
        current.map((item) => item.id === modulo.id ? updatedModule : item),
      );
      cancelEditing();
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setSaving(false);
    }
  }

  async function deleteModule(modulo) {
    if (!window.confirm(`Deseja excluir o módulo "${modulo.titulo}"?`)) return;

    setDeletingId(modulo.id);
    setError("");
    try {
      await axiosClient.delete(`/modulos/${modulo.id}`);
      setModulos((current) => current.filter((item) => item.id !== modulo.id));
      if (editingId === modulo.id) cancelEditing();
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <section className="modulos-curso" aria-labelledby="modulos-curso-titulo">
      <div className="modulos-heading">
        <h2 id="modulos-curso-titulo">Módulos deste curso</h2>
        {isAdmin && (
          <button
            className="btn"
            type="button"
            onClick={() => {
              setCreating((current) => !current);
              setError("");
            }}
          >
            {creating ? "Cancelar" : "Criar módulo"}
          </button>
        )}
      </div>
      {error && <p className="form-error" role="alert">{error}</p>}
      {isAdmin && creating && (
        <form className="modulo-edit-form modulo-create-form" onSubmit={createModule}>
          <label>
            Título
            <input
              name="titulo"
              value={newModule.titulo}
              onChange={updateNewModule}
              minLength={5}
              required
            />
          </label>
          <label>
            Descrição
            <textarea
              name="descricao"
              value={newModule.descricao}
              onChange={updateNewModule}
              maxLength={500}
              required
            />
          </label>
          <label>
            Conteúdo
            <textarea
              name="conteudo"
              value={newModule.conteudo}
              onChange={updateNewModule}
              maxLength={1000}
              required
            />
          </label>
          <button className="btn" type="submit" disabled={creatingModule}>
            {creatingModule ? "Criando..." : "Salvar módulo"}
          </button>
        </form>
      )}
      {modulosDoCurso.length === 0 ? (
        <p>Este curso ainda não possui módulos.</p>
      ) : (
        <div className="modulos-tabela-wrapper">
          <table className="modulos-tabela">
            <thead>
              <tr>
                <th scope="col">Módulo</th>
                <th scope="col">Descrição</th>
                <th scope="col">Conteúdo</th>
                {isAdmin && <th scope="col">Ações</th>}
              </tr>
            </thead>
            <tbody>
              {modulosDoCurso.map((modulo) => (
                <tr key={modulo.id}>
                  {editingId === modulo.id ? (
                    <td colSpan={isAdmin ? 4 : 3}>
                      <form
                        className="modulo-edit-form"
                        onSubmit={(event) => saveModule(event, modulo)}
                      >
                        <label>
                          Título
                          <input
                            name="titulo"
                            value={editValues.titulo}
                            onChange={updateEditValue}
                            required
                          />
                        </label>
                        <label>
                          Descrição
                          <textarea
                            name="descricao"
                            value={editValues.descricao}
                            onChange={updateEditValue}
                            required
                          />
                        </label>
                        <label>
                          Conteúdo
                          <textarea
                            name="conteudo"
                            value={editValues.conteudo}
                            onChange={updateEditValue}
                            required
                          />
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
                      <th scope="row">{modulo.titulo}</th>
                      <td>{modulo.descricao}</td>
                      <td>{modulo.conteudo}</td>
                      {isAdmin && (
                        <td>
                          <div className="modulo-acoes">
                            <button
                              className="btn"
                              type="button"
                              onClick={() => startEditing(modulo)}
                              disabled={deletingId === modulo.id}
                            >
                              Editar
                            </button>
                            <button
                              className="modulo-action-button modulo-action-button-danger"
                              type="button"
                              onClick={() => deleteModule(modulo)}
                              disabled={deletingId === modulo.id}
                            >
                              {deletingId === modulo.id ? "Excluindo..." : "Excluir"}
                            </button>
                          </div>
                        </td>
                      )}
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

export default CursosTable;
