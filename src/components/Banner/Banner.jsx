import "./Banner.css";
<<<<<<< HEAD
=======
import bannerImage from "../../assets/optimized/banner-pagina-inicial.jpg";
>>>>>>> 053a50b32ba4cac34fcc5c3c5de7316488e5b265

export default function Banner() {
  return (
    <section className="hero" id="inicio">
      <img
        className="hero-background"
<<<<<<< HEAD
        src="https://res.cloudinary.com/nmvcfqcp/image/upload/v1796852159/PHOTO-2026-12-05-12-09-25.jpg"
        alt=""
=======
        src={bannerImage}
        alt=""
        fetchPriority="high"
        decoding="async"
>>>>>>> 053a50b32ba4cac34fcc5c3c5de7316488e5b265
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
