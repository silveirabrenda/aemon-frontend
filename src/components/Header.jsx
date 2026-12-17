const Header = () => {
  return (
    <section className="hero">
      <div className="hero-content">
        <h2>Teste e aprenda<br />acessibilidade digital.</h2>
        <p>
          Com o AEMON, você simula, aprende e identifica
          <br className="desktop-break" /> barreiras para tornar a web mais inclusiva.
        </p>
        <div className="cta-buttons">
          <a className="btn" href="#cursos">Aprenda</a>
          <a className="btn" href="#simule">Simule</a>
          <a className="btn" href="#contato">Contato</a>
        </div>
      </div>
    </section>
  );
};

export default Header;
