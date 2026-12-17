import Header from "../../components/Header";
import { Cards } from "../../components/Cards/Cards";
import { useCursos } from "../../context/CursosProvider";

const funcionalidades = [
  {
    titulo: "Aprenda",
    descricao: "Confira nosso mini curso sobre acessibilidade no desenvolvimento web.",
    imagem: "/assets/aprenda.png",
  },
  {
    titulo: "Simule",
    descricao: "Teste sua paleta de cores e confira sua acessibilidade.",
    imagem: "/assets/simule.png",
  },
  {
    titulo: "Contato",
    descricao: "Entre em contato para perguntas e sugestões.",
    imagem: "/assets/contato.png",
  },
];

function CursosGrid() {
  const { cursos, loading, error, loadCursos } = useCursos();

  if (loading) return <p className="status-message">Carregando cursos...</p>;
  if (error) {
    return (
      <div className="status-message" role="alert">
        <p>{error}</p>
        <button className="btn" type="button" onClick={() => void loadCursos()}>Tentar novamente</button>
      </div>
    );
  }
  if (cursos.length === 0) {
    return <p className="status-message">Nenhum curso disponível no momento.</p>;
  }

  return (
    <>
      <p className="course-count">Cursos disponíveis: {cursos.length}</p>
      <div className="cursos-grid">
        {cursos.map((curso) => (
          <Cards key={curso.id} item={curso} />
        ))}
      </div>
    </>
  );
}

function Home() {
  return (
    <>
      <Header />
      <section className="funcionalidades" aria-label="Funcionalidades">
        {funcionalidades.map((item) => (
          <article className="bloco" id={item.titulo.toLowerCase()} key={item.titulo}>
            <img src={item.imagem} alt="" />
            <h2>{item.titulo}</h2>
            <p>{item.descricao}</p>
          </article>
        ))}
      </section>

      <section className="sobre" aria-labelledby="sobre-titulo">
        <img src="/assets/sobrenos.png" alt="Ilustração sobre o projeto AEMON" />
        <div className="texto-sobre">
          <h2 id="sobre-titulo">Sobre Nós</h2>
          <p>
            O AEMON é uma ferramenta que nasceu da necessidade de tornar o mundo
            digital mais acessível. Inspirado por desafios reais enfrentados por
            pessoas com deficiência visual, ele busca auxiliar desenvolvedores e
            testadores a aprenderem e simularem a acessibilidade de interfaces de
            forma clara e eficiente. Este é o projeto piloto do futuro TCC em
            Sistemas para Internet do IFSUL, feito como projeto avaliativo da
            disciplina de Desenvolvimento Front-End I.
          </p>
        </div>
      </section>

      <section className="cursos-section" id="cursos" aria-labelledby="cursos-titulo">
        <div className="section-heading">
          <h2 id="cursos-titulo">Aprenda sobre acessibilidade</h2>
          <p>Explore os cursos disponíveis na plataforma ÆMON.</p>
        </div>
        <CursosGrid />
      </section>
    </>
  );
}

export default Home;
