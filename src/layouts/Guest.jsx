
import { Outlet } from "react-router";
import { useState } from "react";
import Header from "../components/Header";
import { Navbar } from "../components/Navbar";
import { ErrorBoundary } from "react-error-boundary";

function AccessibilityWidget() {
  const [isOpen, setIsOpen] = useState(false);
  const [largeText, setLargeText] = useState(false);
  const [largeCursor, setLargeCursor] = useState(false);

  return (
    <div className="acessibilidade-widget">
      {isOpen && (
        <section className="menu-acessibilidade" aria-label="Opções de acessibilidade">
          <h2>Acessibilidade</h2>
          <label>
            <input
              type="checkbox"
              checked={largeText}
              onChange={(event) => {
                const enabled = event.target.checked;
                setLargeText(enabled);
                document.body.classList.toggle("fonte-grande", enabled);
              }}
            />
            Aumentar fonte
          </label>
          <label>
            <input
              type="checkbox"
              checked={largeCursor}
              onChange={(event) => {
                const enabled = event.target.checked;
                setLargeCursor(enabled);
                document.body.classList.toggle("cursor-grande", enabled);
              }}
            />
            Cursor grande
          </label>
        </section>
      )}
      <button
        className="btn-acessibilidade"
        type="button"
        aria-label={isOpen ? "Fechar menu de acessibilidade" : "Abrir menu de acessibilidade"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        ♿
      </button>
    </div>
  );
}

function Guest() {
  return (
    <>
      <Navbar />
      <main>
        <ErrorBoundary
          fallbackRender={({ error }) => (
            <p className="status-message" role="alert">
              Não foi possível carregar esta página: {error.message}
            </p>
          )}
        >
          <Outlet />
        </ErrorBoundary>
      </main>
      <footer className="footer" id="contato">
        <p>© 2025 ÆMON • Projeto de acessibilidade digital</p>
      </footer>
      <AccessibilityWidget />
    </>
  );
}

export default Guest;