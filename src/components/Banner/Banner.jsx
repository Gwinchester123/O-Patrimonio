import "./Banner.css";

export default function Banner() {
  return (
    <section className="hero" id="inicio">
      <img
        className="hero-background"
        src="https://res.cloudinary.com/nmvcfqcp/image/upload/v1796852159/PHOTO-2026-12-05-12-09-25.jpg"
        alt=""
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
