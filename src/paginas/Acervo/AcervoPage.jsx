import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import "./Acervo.css";

export default function AcervoPage() {
  return (
    <div>
      <Header />

      <main id="main-content" className="event-page" tabIndex={-1}>
        <div className="event-page-inner">
          <span className="event-meta">Acervo Histórico</span>
          <h1>Acervo Histórico</h1>

          <p>
            O acervo reúne registros, narrativas e imagens que documentam os saberes,
            práticas e memórias do povo de Limoeiro do Norte.
          </p>

          <p>
            A partir dessas fontes, é possível compreender melhor a cultura local e a
            forma como as manifestações continuam sendo vividas e transmitidas ao longo
            do tempo.
          </p>

          <ul className="acervo-list">
            <li>Manifestações culturais</li>
            <li>Memórias e histórias locais</li>
            <li>Documentos e registros visuais</li>
            <li>Patrimônio cultural do território</li>
          </ul>

          <section className="acervo-links" aria-label="Conteúdos externos do acervo">
            <a
              className="acervo-link"
              href="https://www.limoeirodonorte.ce.gov.br/informa/1419;FESTA"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="acervo-link-title">Festa da Fogosa</span>
              <span className="acervo-link-source">
                Fonte: Prefeitura Municipal de Limoeiro do Norte.
              </span>
            </a>

            <a
              className="acervo-link"
              href="https://mapacultural.secult.ce.gov.br/files/agent/34312/curriculum-boi-pai-do-campo-2026-atz.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="acervo-link-title">
                Currículo do Boi Pai do Campo
              </span>
              <span className="acervo-link-source">
                Fonte: Mapa Cultural do Ceará.
              </span>
            </a>

            <a
              className="acervo-link"
              href="https://www.al.ce.gov.br/noticias/54609-louceiras-de-limoeiro-do-norte-protagonizam-o-sexto-episodio-da-serie-ceara-raiz"
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="acervo-link-title">
                Louceiras de Limoeiro do Norte protagonizam o sexto episódio da série Ceará Raiz
              </span>
              <span className="acervo-link-source">
                Fonte: Assembleia Legislativa do Estado do Ceará.
              </span>
            </a>
          </section>

          <Link className="button button-primary" to="/">
            Voltar para a home
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
