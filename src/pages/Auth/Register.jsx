import { useState } from "react";
import { Link, useNavigate } from "react-router";
import { getApiErrorMessage, useAuth } from "../../context/AuthProvider";

function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(event) {
    event.preventDefault();
    setSubmitting(true);
    setError("");

    try {
      await register({ name, email, password });
      navigate("/login", { replace: true, state: { registered: true } });
    } catch (requestError) {
      setError(getApiErrorMessage(requestError));
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="auth-page">
      <div className="form-panel">
        <h1>Criar conta</h1>
        <p>Cadastre-se para acompanhar seus estudos de acessibilidade.</p>
        {error && <p className="form-error" role="alert">{error}</p>}
        <form className="app-form" onSubmit={handleSubmit}>
          <label htmlFor="register-name">Nome completo</label>
          <input
            id="register-name"
            type="text"
            autoComplete="name"
            minLength={3}
            maxLength={50}
            value={name}
            onChange={(event) => setName(event.target.value)}
            required
          />
          <label htmlFor="register-email">E-mail</label>
          <input
            id="register-email"
            type="email"
            autoComplete="email"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
          <label htmlFor="register-password">Senha (mínimo de 8 caracteres)</label>
          <input
            id="register-password"
            type="password"
            autoComplete="new-password"
            minLength={8}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            required
          />
          <button className="btn" type="submit" disabled={submitting}>
            {submitting ? "Cadastrando..." : "Criar conta"}
          </button>
        </form>
        <p className="auth-alternative">
          Já tem conta? <Link to="/login">Entrar</Link>
        </p>
      </div>
    </section>
  );
}

export default Register;
