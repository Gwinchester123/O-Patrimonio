import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ImageViewer from "../../components/ImageViewer/ImageViewer";
import camara from "../../assets/camara-municipal.jpeg";
import casaJudite from "../../assets/optimized/casa-judite.jpg";
import casaraoCvt from "../../assets/casarao-cvt.jpeg";
import villaEstacio from "../../assets/casarao-villa-estacio.jpeg";
import colegio from "../../assets/colegio-diocesano.jpeg";
import palacio from "../../assets/palacio-episcopal.jpeg";
import "./PatrimonioMaterial.css";

const patrimonio = [
  {
    name: "Câmara Municipal",
    image: camara,
    icon: "government",
    summary:
      "Instituição histórica ligada à formação política e administrativa de Limoeiro do Norte.",
    historyTitle: "História da Câmara Municipal de Limoeiro do Norte",
    preview:
      "A história do Poder Legislativo de Limoeiro do Norte está ligada à formação do próprio município. A localidade foi elevada à categoria de vila em 1871, quando ainda era conhecida como Vila de São João do Jaguaribe.",
    history:
      "A história do Poder Legislativo de Limoeiro do Norte está ligada à formação do próprio município. A localidade foi elevada à categoria de vila em 1871, quando ainda era conhecida como Vila de São João do Jaguaribe. \n\nNesse período, a Câmara Municipal tinha papel central na administração local: além de deliberar sobre os assuntos da vila, seu presidente também exercia funções administrativas que, mais tarde, passaram a caber ao prefeito. A emancipação política e a elevação à categoria de cidade ocorreram em 30 de agosto de 1897. \n\nDe acordo com registros históricos disponíveis, João Ennes foi o primeiro presidente da Câmara. A primeira composição mencionada era formada por sete integrantes: João Ennes, Antônio Alves de Carvalho Lima, Fernando Deodato Collares, André Nogueira Epiphanio, Manoel Lourenço de Oliveira Gondim, José da Costa Silva e Agostinho Xavier Nogueira. Naquele tempo, ainda não havia prefeito como conhecemos hoje; por isso, o presidente da Câmara também participava da condução da administração municipal. \n\nAo longo dos anos, a Câmara consolidou-se como a sede do Poder Legislativo municipal. Atualmente, suas principais funções são elaborar e votar leis de interesse local, apreciar matérias relativas ao orçamento e fiscalizar os atos do Poder Executivo. O trabalho legislativo ocorre por meio do plenário, das sessões e das comissões, além da atuação dos vereadores eleitos pela população.",
  },
  { name: "Casa Judite Chaves Saraiva", image: casaJudite, icon: "house" },
  { name: "Casarão do CVT", image: casaraoCvt, icon: "historic" },
  { name: "Casarão Villa Estácio", image: villaEstacio, icon: "architecture" },
  { name: "Colégio Diocesano", image: colegio, icon: "school" },
  { name: "Palácio Episcopal", image: palacio, icon: "religious" },
];
const intro =
  "Preservar o patrimônio material de Limoeiro do Norte é cuidar de referências que guardam a história, a memória e a identidade da comunidade.";

function HeritageIcon({ type }) {
  const common = {
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 1.6,
    strokeLinecap: "round",
    strokeLinejoin: "round",
  };
  const drawings = {
    government: (
      <>
        <path d="M3 9h18L12 4 3 9Z" />
        <path d="M5 10v8m4-8v8m6-8v8m4-8v8M3 20h18M2 22h20" />
      </>
    ),
    house: (
      <>
        <path d="m3 11 9-7 9 7" />
        <path d="M5 10v11h14V10m-9 11v-6h4v6" />
        <path d="M8 12h.01M16 12h.01" />
      </>
    ),
    historic: (
      <>
        <path d="M4 20V9l8-5 8 5v11M2 21h20" />
        <path d="M8 20v-6h8v6M8 10h.01M16 10h.01M12 9v2" />
      </>
    ),
    architecture: (
      <>
        <path d="M3 21h18M5 21V9h14v12M3 9l9-5 9 5" />
        <path d="M8 13h3v4H8zm5 0h3v4h-3z" />
        <path d="M10 9h4" />
      </>
    ),
    school: (
      <>
        <path d="m3 9 9-5 9 5-9 5-9-5Z" />
        <path d="M6 11v5c3 3 9 3 12 0v-5M21 9v7" />
        <path d="M19 18h4" />
      </>
    ),
    religious: (
      <>
        <path d="M4 21h16M6 21V10l6-4 6 4v11M12 2v7m-3-4h6" />
        <path d="M10 21v-6h4v6M8 12h.01M16 12h.01" />
      </>
    ),
  };
  return (
    <svg
      viewBox="0 0 24 24"
      width="21"
      height="21"
      aria-hidden="true"
      {...common}
    >
      {drawings[type]}
    </svg>
  );
}

export default function PatrimonioMaterialPage() {
  const [expanded, setExpanded] = useState(null);
  const [historyExpanded, setHistoryExpanded] = useState(false);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const [selectedHistoryIndex, setSelectedHistoryIndex] = useState(null);
  const openerRef = useRef(null);
  const historyOpenerRef = useRef(null);
  const historyCloseRef = useRef(null);
  const activeHistory =
    selectedHistoryIndex === null ? null : patrimonio[selectedHistoryIndex];

  useEffect(() => {
    if (!activeHistory) return undefined;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    historyCloseRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") setSelectedHistoryIndex(null);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      historyOpenerRef.current?.focus();
    };
  }, [activeHistory]);

  return (
    <div className="louceiras-page patrimonio-material-page">
      <Header />
      <main id="main-content" className="louceiras-shell" tabIndex={-1}>
        <div className="manifestation-topline">
          <Link to="/">Início</Link>
          <span className="manifestation-slash" aria-hidden="true">
            /
          </span>
          <Link to="/#manifestacoes">Manifestações</Link>
          <span className="manifestation-slash" aria-hidden="true">
            /
          </span>
          <span aria-current="page">Patrimônio Material</span>
        </div>
        <section className="louceiras-intro">
          <h1>Patrimônio Material</h1>
        </section>
        <p className="patrimonio-intro">{intro}</p>
        <section
          className="patrimonio-accordion"
          aria-label="Patrimônios materiais"
        >
          {patrimonio.map((item, index) => {
            const isOpen = expanded === index;
            const panelId = `patrimonio-panel-${index}`;
            return (
              <article
                className={`patrimonio-item${isOpen ? " is-open" : ""}`}
                key={item.name}
              >
                <button
                  className="patrimonio-trigger"
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => {
                    setExpanded(isOpen ? null : index);
                    setHistoryExpanded(false);
                  }}
                >
                  <span className="patrimonio-icon">
                    <HeritageIcon type={item.icon} />
                  </span>
                  <span className="patrimonio-heading">
                    <span className="patrimonio-name">{item.name}</span>
                    <span className="patrimonio-summary">
                      {item.summary || "Resumo histórico ainda não cadastrado."}
                    </span>
                  </span>
                  <span className="patrimonio-chevron" aria-hidden="true">
                    <svg
                      viewBox="0 0 24 24"
                      width="22"
                      height="22"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="m6 9 6 6 6-6" />
                    </svg>
                  </span>
                </button>
                <div className="patrimonio-panel" id={panelId} hidden={!isOpen}>
                  <button
                    className="patrimonio-photo"
                    type="button"
                    aria-label={`Ampliar fotografia: ${item.name}`}
                    onClick={(event) => {
                      openerRef.current = event.currentTarget;
                      setSelectedImageIndex(index);
                    }}
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      loading="lazy"
                      decoding="async"
                    />
                    <span className="patrimonio-photo-label" aria-hidden="true">
                      <svg
                        viewBox="0 0 24 24"
                        width="17"
                        height="17"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                      >
                        <circle cx="10.8" cy="10.8" r="6.8" />
                        <path d="m16 16 5 5" />
                      </svg>
                      Ampliar imagem
                    </span>
                  </button>
                  <div
                    className="patrimonio-history"
                    aria-label={`Histórico: ${item.name}`}
                  >
                    {item.history ? (
                      <>
                        <div className="patrimonio-history-content">
                          {item.historyTitle && <h2>{item.historyTitle}</h2>}
                          {item.preview ? (
                            <p>{item.preview}</p>
                          ) : (
                            <p>{item.history.split("\n\n")[0]}</p>
                          )}
                        </div>
                        {(item.history.length >
                          (item.preview || item.history.split("\n\n")[0])
                            .length ||
                          item.sections?.length > 0) && (
                          <button
                            className="patrimonio-read-more"
                            type="button"
                            aria-expanded={historyExpanded}
                            onClick={(event) => {
                              historyOpenerRef.current = event.currentTarget;
                              setSelectedHistoryIndex(index);
                            }}
                          >
                            Leia mais
                            <svg
                              viewBox="0 0 24 24"
                              width="17"
                              height="17"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.8"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              aria-hidden="true"
                            >
                              <path
                                d={
                                  historyExpanded
                                    ? "m6 15 6-6 6 6"
                                    : "m6 9 6 6 6-6"
                                }
                              />
                            </svg>
                          </button>
                        )}
                      </>
                    ) : (
                      <p className="patrimonio-unavailable">
                        Histórico completo ainda não cadastrado.
                      </p>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      </main>
      {activeHistory && (
        <div
          className="patrimonio-history-modal"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget)
              setSelectedHistoryIndex(null);
          }}
        >
          <section
            className="patrimonio-history-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="patrimonio-history-title"
          >
            <button
              ref={historyCloseRef}
              className="patrimonio-history-close"
              type="button"
              aria-label="Fechar histórico"
              onClick={() => setSelectedHistoryIndex(null)}
            >
              ×
            </button>
            <div className="patrimonio-history-dialog-content">
              <h2 id="patrimonio-history-title">
                {activeHistory.historyTitle || activeHistory.name}
              </h2>
              {activeHistory.sections
                ? activeHistory.sections.map((section) => (
                    <section
                      className="patrimonio-history-section"
                      key={section.title || section.paragraphs[0]}
                    >
                      {section.title && <h3>{section.title}</h3>}
                      {section.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </section>
                  ))
                : activeHistory.history
                    .split("\n\n")
                    .map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
            </div>
          </section>
        </div>
      )}{" "}
      <ImageViewer
        images={patrimonio.map(({ name, image }) => ({
          src: image,
          alt: name,
          caption: name,
        }))}
        selectedIndex={selectedImageIndex}
        onClose={() => setSelectedImageIndex(null)}
        onSelect={setSelectedImageIndex}
        openerRef={openerRef}
        ariaLabel="Fotografias do patrimônio material"
      />
      <Footer />
    </div>
  );
}
