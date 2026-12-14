import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ImageViewer from "../../components/ImageViewer/ImageViewer";
import casaJudite from "../../assets/optimized/casa-judite.jpg";
import villaEstacio from "../../assets/casarao-villa-estacio.jpeg";
import colegio from "../../assets/colegio-diocesano.jpg";
import palacio from "../../assets/palacio-episcopal.jpeg";
import "./PatrimonioMaterial.css";

const camara =
  "https://res.cloudinary.com/nmvcfqcp/image/upload/w_1400,c_limit,f_auto,q_auto/v1796852171/camara_municipal.jpg";
const casaraoCvt =
  "https://res.cloudinary.com/nmvcfqcp/image/upload/w_1400,c_limit,f_auto,q_auto/v1796852172/patrimonio_cvt.jpg";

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
  {
    name: "Casa Judite Chaves Saraiva",
    image: casaJudite,
    icon: "house",
    summary:
      "Antiga residência de Judite e Custódio Saraiva de Meneses, ligada à memória política e cultural da cidade.",
    historyTitle:
      "A Casa de Judite Chaves Saraiva: Memória e História de Limoeiro do Norte",
    preview:
      "A antiga residência de Judite Chaves Saraiva e Custódio Saraiva de Meneses, localizada no centro histórico de Limoeiro do Norte, é um importante símbolo da memória política e cultural da cidade. A família Chaves exerceu grande influência na política local por décadas, e Judite se destacou como liderança feminina, sendo reconhecida como cidadã limoeirense em 1968. Seu esposo também ocupou cargos públicos, como juiz e prefeito.",
    history:
      "A antiga residência de Judite Chaves Saraiva e Custódio Saraiva de Meneses, localizada no centro histórico de Limoeiro do Norte, é um importante símbolo da memória política e cultural da cidade. A família Chaves exerceu grande influência na política local por décadas, e Judite se destacou como liderança feminina, sendo reconhecida como cidadã limoeirense em 1968. Seu esposo também ocupou cargos públicos, como juiz e prefeito.\n\nO casarão, típico das moradias de famílias abastadas do interior cearense, chama atenção por sua arquitetura senhorial e por ter abrigado, entre outros usos, a Biblioteca Pública Municipal. Um dos episódios mais marcantes ligados ao imóvel ocorreu em 1927, quando Lampião e seu bando passaram por Limoeiro do Norte após o ataque frustrado a Mossoró. A visita foi pacífica, mas revelou relações de negociação entre cangaceiros e lideranças locais.\n\nAssim, a casa representa muito mais do que uma construção antiga: reúne lembranças da política regional, da atuação de Judite, da passagem do cangaço e da história arquitetônica de Limoeiro do Norte.",
  },
  {
    name: "Casarão do CVT",
    image: casaraoCvt,
    icon: "historic",
    summary:
      "Casarão do século XIX que preserva a memória da família Bessa e hoje abriga iniciativas de educação e cultura.",
    historyTitle:
      "O Casarão do CVT: uma jornada de dois séculos no coração de Limoeiro do Norte",
    preview:
      "O casarão da família Bessa foi construído no século XIX por Joaquim Ribeiro Bessa e Maria Izabel de Holanda. Além de residência, servia como centro dos negócios e da influência política da família. Após a morte de Joaquim, o imóvel passou ao Cônego Francisco Ribeiro Bessa, importante liderança religiosa e política que atuou pela emancipação de Limoeiro do Norte.",
    history:
      "O casarão da família Bessa foi construído no século XIX por Joaquim Ribeiro Bessa e Maria Izabel de Holanda. Além de residência, servia como centro dos negócios e da influência política da família. Após a morte de Joaquim, o imóvel passou ao Cônego Francisco Ribeiro Bessa, importante liderança religiosa e política que atuou pela emancipação de Limoeiro do Norte.\n\nEm 1989, o casarão foi adquirido pelo Governo do Estado do Ceará, restaurado e transformado em Centro Cultural e Artesanal. Em 1997, passou a abrigar o Núcleo de Informação Tecnológica (NIT), oferecendo atividades culturais e educativas. O prédio também recebeu o Museu da Imagem e do Som de Limoeiro do Norte, inaugurado em 2003.\n\nAtualmente, o casarão abriga o Centro Vocacional Tecnológico (CVT), que oferece cursos e atividades de formação profissional. O edifício permanece como patrimônio histórico e cultural de Limoeiro do Norte, unindo a memória da família Bessa às iniciativas de educação e cultura da cidade.",
  },
  {
    name: "Casarão Villa Estácio",
    image: villaEstacio,
    icon: "architecture",
    summary:
      "Edifício histórico de 1932 que hoje abriga a Biblioteca Pública Municipal Dr. João Eduardo Neto.",
    historyTitle:
      "Casarão Villa Estácio: arquitetura e memória de Limoeiro do Norte",
    preview:
      "Construído em 1932, no cruzamento das ruas Coronel Serafim Chaves e Coronel Sindulfo Chaves, em frente à Praça Coronel Raimundo Estácio e atrás da Catedral, o casarão da Villa Estácio é um dos edifícios históricos mais marcantes de Limoeiro do Norte. Foi erguido por iniciativa do Coronel Raimundo Estácio de Sousa, figura de destaque na vida política e socioeconômica da região, durante um período de crescimento e afirmação do município no Vale do Jaguaribe.",
    history:
      "Construído em 1932, no cruzamento das ruas Coronel Serafim Chaves e Coronel Sindulfo Chaves, em frente à Praça Coronel Raimundo Estácio e atrás da Catedral, o casarão da Villa Estácio é um dos edifícios históricos mais marcantes de Limoeiro do Norte. Foi erguido por iniciativa do Coronel Raimundo Estácio de Sousa, figura de destaque na vida política e socioeconômica da região, durante um período de crescimento e afirmação do município no Vale do Jaguaribe.\n\nA construção chama atenção pela arquitetura imponente, com paredes espessas feitas de tijolos maciços e grandes janelas de madeira voltadas para o centro urbano. Os detalhes ornamentais foram realizados pelo artífice local Mestre Sombra, contribuindo para a elegância e a identidade própria do imóvel. Na época, suas dimensões e características também expressavam o prestígio de seus moradores.\n\nAlém de residência, a Villa Estácio foi um importante espaço de convivência social e política. Seus salões receberam personalidades da região e sediaram reuniões e recepções, participando da vida pública de Limoeiro do Norte ao longo de várias décadas. Com as mudanças da cidade e o crescimento urbano, o casarão deixou de cumprir sua função residencial e passou a servir à comunidade de outra forma.\n\nO imóvel permaneceu na família Estácio e foi herdado por Francisca Maria Landim Estácio, filha do coronel. Atualmente, funciona como sede da Biblioteca Pública Municipal Dr. João Eduardo Neto. Após processos de revitalização, o prédio continua a preservar sua arquitetura e a reunir passado e presente: o espaço que já foi cenário de encontros e decisões políticas hoje promove o acesso à leitura, à educação e ao conhecimento, mantendo viva a memória de Limoeiro do Norte.",
  },
  {
    name: "Colégio Diocesano",
    image: colegio,
    icon: "school",
    summary:
      "Instituição de ensino fundada em 1942, referência educacional e cultural de Limoeiro do Norte.",
    historyTitle:
      "Colégio Diocesano Padre Anchieta: educação e identidade de Limoeiro do Norte",
    preview:
      "O Colégio Diocesano Padre Anchieta é uma das instituições educacionais mais importantes de Limoeiro do Norte. Idealizado pelo primeiro bispo da cidade, Dom Aureliano Matos, foi criado para contribuir com o desenvolvimento do Vale do Jaguaribe por meio da educação.",
    history:
      "O Colégio Diocesano Padre Anchieta é uma das instituições educacionais mais importantes de Limoeiro do Norte. Idealizado pelo primeiro bispo da cidade, Dom Aureliano Matos, foi criado para contribuir com o desenvolvimento do Vale do Jaguaribe por meio da educação.\n\nAs aulas começaram em 29 de março de 1942, com o nome de Ginásio Diocesano — Educandário Padre Anchieta. Sua construção contou com a mobilização da comunidade, que arrecadou recursos para viabilizar o projeto. Antes de se instalar na sede definitiva, a escola funcionou nas dependências do Núcleo de Integração Territorial (NIT).\n\nAo longo de sua história, o colégio formou gerações de estudantes e tornou-se referência no Ceará e no Nordeste. Entre seus educadores, destaca-se o Padre Francisco de Assis Pitombeira, conhecido como “Padre-Mestre”, que dirigiu a instituição por mais de cinquenta anos.\n\nInicialmente voltado apenas para meninos, o Diocesano hoje recebe estudantes de ambos os sexos, da Educação Infantil ao Ensino Médio. Sua proposta une formação acadêmica, cidadã e cristã, acompanhada de atividades culturais, esportivas e pedagógicas.\n\nConhecido como “Dió”, o colégio passou por ampliações e modernizações, preservando parte de sua história e mantendo espaços como o Acervo Padre Pitombeira. Celebrado por alunos, ex-alunos e pela comunidade, continua sendo um importante símbolo da educação e da identidade de Limoeiro do Norte.",
  },
  {
    name: "Palácio Episcopal",
    image: palacio,
    icon: "religious",
    summary:
      "Residência episcopal e centro religioso, símbolo da fé e da memória cultural de Limoeiro do Norte.",
    historyTitle:
      "Palácio Episcopal de Limoeiro do Norte: fé, história e memória",
    preview:
      "Em 1938, o Papa Pio XII criou a Diocese de Limoeiro do Norte, tornando a cidade sede episcopal. Dom Aureliano Matos foi nomeado seu primeiro bispo, mas só tomou posse em 1940, após a construção do Palácio Episcopal.",
    history:
      "Em 1938, o Papa Pio XII criou a Diocese de Limoeiro do Norte, tornando a cidade sede episcopal. Dom Aureliano Matos foi nomeado seu primeiro bispo, mas só tomou posse em 1940, após a construção do Palácio Episcopal.\n\nO edifício tornou-se residência do bispo e centro administrativo e religioso da Diocese. Também recebeu padres, fiéis e autoridades, sendo um espaço importante para decisões e encontros. O Palácio integrou o projeto de Dom Aureliano, que promoveu diversas obras educacionais, sociais e religiosas na cidade, entre elas o Ginásio Diocesano, a Maternidade São Raimundo e o Seminário Cura D’Ars.\n\nAo longo das décadas, o prédio acompanhou a história da Diocese e as mudanças de seus bispos. Sua memória também é preservada no Museu Padre Mariano Rocha Matos, que reúne objetos ligados ao clero local.\n\nEm 2025, o Palácio passou por uma reforma estrutural, anunciada por Dom André Vital Freire. Mais que uma residência, o Palácio Episcopal é um importante símbolo da história religiosa e cultural de Limoeiro do Norte.",
  },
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
    <div className="manifestation-page patrimonio-material-page">
      <Header />
      <main id="main-content" className="manifestation-shell" tabIndex={-1}>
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
