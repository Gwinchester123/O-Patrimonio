import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import "./SobrePage.css";
import bannerImage from "../../assets/header_1280x560.png";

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
            <span className="about-kicker">O Portal</span>
            <h1 id="about-title">Sobre</h1>
            <p>
              O Patrimônio é um portal cultural que reúne registros, histórias e
              expressões da identidade de Limoeiro do Norte, contribuindo para
              preservar e divulgar a memória cultural do município.
            </p>
          </div>

          <figure className="about-hero-visual">
            <img
              src={bannerImage}
              alt="Ilustração de uma praça com igreja e palmeiras ao entardecer"
            />
          </figure>
        </section>

        <div className="about-details">
          <section className="about-detail-row" aria-labelledby="about-origin">
            <h2 id="about-origin">Nossa origem</h2>
            <p>
              O portal foi desenvolvido como projeto acadêmico para organizar e
              divulgar informações sobre manifestações e referências culturais de
              Limoeiro do Norte.
            </p>
          </section>

          <section className="about-detail-row" aria-labelledby="about-purpose">
            <h2 id="about-purpose">Nosso propósito</h2>
            <p>
              Valorizar as manifestações culturais, reunir registros e histórias e
              facilitar o acesso à memória cultural do município.
            </p>
          </section>

          <section className="about-realization" aria-labelledby="about-realization-title">
            <h2 id="about-realization-title">Realização</h2>
            <p>
              Projeto acadêmico de divulgação do patrimônio cultural de Limoeiro do
              Norte.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
