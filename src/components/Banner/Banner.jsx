import "./Banner.css";
import bannerImage from "../../assets/optimized/banner-pagina-inicial.jpg";

export default function Banner() {
  return (
    <section className="hero" id="inicio">
      <img
        className="hero-background"
        src={bannerImage}
        alt=""
        fetchPriority="high"
        decoding="async"
      />
      <div className="hero-overlay"></div>

      <div className="hero-content">
        <span className="eyebrow light">
          LIMOEIRO DO NORTE · CEARÁ · BRASIL
        </span>

        <h1>
          O <em>Patrimônio</em>
        </h1>

        <p className="hero-subtitle">
          Material e Imaterial de Limoeiro do Norte.
        </p>

        <a className="button button-primary" href="#manifestacoes">
          Conheça as manifestações <span aria-hidden="true">→</span>
        </a>
      </div>
    </section>
  );
}
