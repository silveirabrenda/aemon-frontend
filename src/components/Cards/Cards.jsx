import { Link } from "react-router";

export const Cards = ({ item }) => {
  return (
    <article className="curso-card">
      <Link className="curso-card-link" to={`/curso/${item.id}`}>
        <h3>{item.titulo}</h3>
        <p>{item.descricao}</p>
        <span className="curso-status">
          {item.ativo ? "Acessar curso →" : "Curso indisponível"}
        </span>
      </Link>
    </article>
  );
};
