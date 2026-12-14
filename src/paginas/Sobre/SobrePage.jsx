import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import "./SobrePage.css";

export default function SobrePage() {
  return (
    <div className="about-page">
      <Header />

      <main id="main-content" className="about-shell" tabIndex={-1}>
        <nav className="about-breadcrumb" aria-label="Navegação estrutural">
          <div className="about-breadcrumb-links">
            <Link to="/">Início</Link>
            <span aria-hidden="true">›</span>
            <span aria-current="page">Sobre</span>
          </div>
          <span className="about-breadcrumb-location">
            O Patrimônio · Limoeiro do Norte, Ceará
          </span>
        </nav>

        <section className="about-hero" aria-labelledby="about-title">
          <div className="about-hero-copy">
            <span className="about-kicker">Cultura e memória</span>
            <h1 id="about-title">Sobre o projeto</h1>
            <p>
              O Patrimônio é um portal cultural sobre Limoeiro do Norte, no Ceará.
              Reunimos histórias, registros e referências sobre as manifestações
              culturais e o patrimônio local para aproximar visitantes das
              memórias que ajudam a formar a identidade do município.
            </p>
          </div>
        </section>

        <div className="about-details">
          <section className="about-detail-row" aria-labelledby="about-origin">
            <h2 id="about-origin">Nossa origem</h2>
            <p>
              Desenvolvido como projeto acadêmico, o portal surgiu da pesquisa e
              da organização de conteúdos sobre a cultura local. As páginas
              apresentam manifestações como o Boi Pai do Campo, as Louceiras e a
              Fogosa, além de registros do patrimônio material e referências para
              quem deseja conhecer mais.
            </p>
          </section>

          <section className="about-detail-row" aria-labelledby="about-purpose">
            <h2 id="about-purpose">Nosso propósito</h2>
            <p>
              Queremos valorizar as pessoas, os saberes e as tradições que mantêm
              viva a memória de Limoeiro do Norte. Ao tornar esses conteúdos mais
              acessíveis, convidamos estudantes, moradores e demais visitantes a
              conhecer, aprender e compartilhar as histórias do município. O
              portal é um ponto de partida para descobrir essas referências e
              explorar suas fontes.
            </p>
          </section>

          <section className="about-team" aria-labelledby="about-team-title">
            <h2 id="about-team-title">Equipe do projeto</h2>
            <p>
              Projeto acadêmico elaborado por discentes dedicados à pesquisa e à
              divulgação da cultura e da memória de Limoeiro do Norte:
            </p>
            <ul className="about-team-list">
              <li>Ana Carolina Campos Mendes da Silva</li>
              <li>Gabriele Alexandre Bezerra</li>
              <li>Gabriel Chaves Silva</li>
              <li>Vívian Martins de Lima</li>
            </ul>
          </section>
        </div>

        <section className="about-partners" aria-labelledby="about-partners-title">
          <div className="about-partners-heading">
            <div className="about-partners-brand">
              <img src="/patrimonio-logo.png" alt="" aria-hidden="true" />
              <span>O Patrimônio</span>
            </div>
            <h2 id="about-partners-title">Instituições parceiras</h2>
          </div>

          <div className="about-partners-grid">
            <article className="about-partner-card">
              <div className="about-partner-image-frame">
                <img
                  className="about-partner-image-ifce"
                  src="/parceiros/ifce-campus-tabuleiro-do-norte.png"
                  alt="Instituto Federal do Ceará, Campus Tabuleiro do Norte"
                  loading="lazy"
                />
              </div>
              <h3>Educação &amp; Pesquisa Técnico-Científica</h3>
            </article>

            <article className="about-partner-card">
              <div className="about-partner-image-frame">
                <img
                  className="about-partner-image-secult"
                  src="/parceiros/secult-limoeiro-do-norte.png"
                  alt="Secretaria Municipal de Cultura e Turismo de Limoeiro do Norte"
                  loading="lazy"
                />
              </div>
              <h3>Secretaria Municipal de Cultura e Turismo</h3>
            </article>

            <article className="about-partner-card">
              <div className="about-partner-image-frame">
                <img
                  className="about-partner-image-lapis"
                  src="/parceiros/lapis.png"
                  alt="LAPIS: Laboratório de Pesquisa, Inovação e Software"
                  loading="lazy"
                />
              </div>
              <h3>Pesquisa, Inovação &amp; Desenvolvimento de Software</h3>
            </article>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
