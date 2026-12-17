import { useState } from "react";
import lessonContent from "../../data/lessonContent.json";

const topicos = [
  {
    titulo: "1. Introdução à Acessibilidade Digital",
    resumo: "A acessibilidade digital remove barreiras para que todas as pessoas possam perceber, compreender e utilizar sites, aplicativos e serviços digitais.",
    ids: ["intro-oque", "intro-importancia", "intro-impactos"],
    subtitulos: [
      "O que é acessibilidade digital?",
      "Por que a acessibilidade é importante?",
      "Impactos positivos",
    ],
  },
  {
    titulo: "2. Tim Berners-Lee e a História da Web Acessível",
    resumo: "A Web foi criada como um espaço aberto para compartilhar informação. Sua universalidade depende de padrões e práticas que incluam pessoas com diferentes habilidades.",
    ids: ["2-1", "2-2", "2-3"],
    subtitulos: [
      "Biografia de Tim Berners-Lee",
      "Criação da Web e inclusão",
      "W3C e WAI",
    ],
  },
  {
    titulo: "3. Deficiências Visuais e Impactos",
    resumo: "As necessidades de pessoas cegas, com baixa visão ou daltonismo variam. Textos alternativos, contraste, ampliação e suporte a leitores de tela reduzem barreiras.",
    ids: ["3-1", "3-2", "3-3", "3-4"],
    subtitulos: [
      "Deficiência visual total (cegueira)",
      "Baixa visão",
      "Tipos de daltonismo",
      "Impactos no uso da internet",
    ],
  },
  {
    titulo: "4. Diretrizes WCAG",
    resumo: "As WCAG são recomendações internacionais para conteúdo acessível, organizadas nos princípios perceptível, operável, compreensível e robusto (POUR).",
    ids: ["4-1", "4-2", "4-3", "4-4"],
    subtitulos: [
      "O que é WCAG?",
      "Princípios POUR",
      "Níveis de conformidade (A, AA, AAA)",
      "Exemplos práticos",
    ],
  },
  {
    titulo: "5. Leis e Normas Brasileiras",
    resumo: "A legislação brasileira, incluindo a Lei Brasileira de Inclusão, estabelece direitos e responsabilidades relacionados à acessibilidade e à inclusão digital.",
    ids: ["5-1", "5-2", "5-3", "5-4"],
    subtitulos: [
      "Lei Brasileira de Inclusão (Lei nº 13.146/2015)",
      "Decreto nº 9.451/2018",
      "Marco Civil da Internet",
      "Responsabilidades e direitos",
    ],
  },
  {
    titulo: "6. Atributos ARIA",
    resumo: "ARIA complementa a semântica HTML quando necessário para comunicar nomes, estados e atualizações de componentes às tecnologias assistivas. HTML semântico deve ser priorizado.",
    ids: ["6-1", "6-2", "6-3", "6-4"],
    subtitulos: [
      "O que é ARIA e por que usar?",
      "Principais atributos ARIA",
      "Boas práticas",
      "Exemplos práticos",
    ],
  },
  {
    titulo: "7. Técnicas de Acessibilidade para Web",
    resumo: "Estrutura semântica, textos alternativos, contraste, foco visível e controles de movimento ajudam a tornar a navegação mais clara e inclusiva.",
    ids: ["7-1", "7-2", "7-3", "7-4", "7-5"],
    subtitulos: [
      "HTML semântico",
      "Texto alternativo em imagens",
      "Contraste e tipografia",
      "Navegação por teclado",
      "Tempo e animações",
    ],
  },
  {
    titulo: "8. Ferramentas para Testar Acessibilidade",
    resumo: "Ferramentas automáticas ajudam a encontrar problemas, mas devem ser combinadas com testes manuais, teclado e tecnologias assistivas.",
    ids: ["8-1", "8-2", "8-3", "8-4", "8-5"],
    subtitulos: [
      "Validador WAVE",
      "Lighthouse",
      "Axe",
      "NVDA e JAWS",
      "Interpretar resultados e corrigir erros",
    ],
  },
  {
    titulo: "9. Acessibilidade além da Web",
    resumo: "Aplicativos, vídeos e documentos também precisam ser acessíveis, com suporte a tecnologias assistivas, legendas, audiodescrição e estrutura navegável.",
    ids: ["9-1", "9-2", "9-3", "9-4"],
    subtitulos: [
      "Aplicativos móveis",
      "Legendas e audiodescrição",
      "Documentos acessíveis",
      "Padrões para aplicativos",
    ],
  },
  {
    titulo: "10. Práticas Inclusivas e Cultura Organizacional",
    resumo: "A inclusão melhora quando equipes aprendem continuamente, envolvem pessoas com deficiência e testam produtos com usuários reais.",
    ids: ["10-1", "10-2", "10-3", "10-4"],
    subtitulos: [
      "Sensibilização de equipes",
      "Inclusão no desenvolvimento",
      "Testes com usuários reais",
      "Educação contínua",
    ],
  },
];

function Aprenda() {
  const [topicoAberto, setTopicoAberto] = useState(null);
  const [aulaSelecionada, setAulaSelecionada] = useState(null);

  return (
    <section className="aprenda-container">
      <nav className="sidebar" aria-label="Tópicos do curso">
        <h1>Tópicos do Curso</h1>
        <ul className="topics-list">
          {topicos.map((topico, index) => {
            const expanded = topicoAberto === index;
            return (
              <li className="topic-item" key={topico.titulo}>
                <button
                  type="button"
                  aria-expanded={expanded}
                  onClick={() => setTopicoAberto(expanded ? null : index)}
                >
                  {topico.titulo}
                </button>
                {expanded && (
                  <ul className="subtopics-list">
                    {topico.subtitulos.map((subtitulo, subtopicIndex) => (
                      <li key={subtitulo}>
                        <button
                          className={aulaSelecionada?.subtitulo === subtitulo ? "selected" : ""}
                          type="button"
                          onClick={() => setAulaSelecionada({
                            id: topico.ids[subtopicIndex],
                            titulo: topico.titulo,
                            subtitulo,
                            resumo: topico.resumo,
                          })}
                        >
                          {subtitulo}
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            );
          })}
        </ul>
      </nav>

      <article className="content-area" aria-live="polite">
        {aulaSelecionada ? (
          <>
            <p className="lesson-topic">{aulaSelecionada.titulo}</p>
            <h2>{aulaSelecionada.subtitulo}</h2>
            <p>{lessonContent[aulaSelecionada.id]?.texto || aulaSelecionada.resumo}</p>
          </>
        ) : (
          <>
            <h2>Bem-vindo ao Mini Curso de Acessibilidade</h2>
            <p>Selecione um subtema no menu para começar.</p>
          </>
        )}
      </article>
    </section>
  );
}

export default Aprenda;
