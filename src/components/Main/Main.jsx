import Banner from "../Banner/Banner";
import { Link } from "react-router-dom";
import louceirasCover from "../../assets/optimized/louceiras-cover.jpg";
import patrimonioMaterial from "../../assets/optimized/patrimonio-cultural-card.jpg";

const manifestations = [
  {
    title: "Boi Pai do Campo",
    image:
      "https://res.cloudinary.com/nmvcfqcp/image/upload/w_800,c_limit,f_auto,q_auto/v1797187972/Boi_da_Faceira_em_Festa_Noturna.png",
    link: "/boi-pai-do-campo",
    description:
      "Personagens, tramas e memórias dessa tradição local.",
  },
  {
    title: "Louceiras",
    image: louceirasCover,
    link: "/louceiras",
    description:
      "Saberes transmitidos entre gerações e histórias de vida.",
  },
  {
    title: "Fogosa",
    image:
      "https://res.cloudinary.com/nmvcfqcp/image/upload/w_800,c_limit,f_auto,q_auto/v1797188657/Fogosa_Foto00.jpg",
    link: "/fogosa",
    description:
      "Preparo feito por famílias e registros que preservam esse sabor tradicional.",
  },
  {
    title: "Patrimônio Material",
    image: patrimonioMaterial,
    link: "/patrimonio-material",
    description:
      "Prédios antigos que atravessam a história da cidade e compõem a paisagem local.",
  },
];

function Arrow() {
  return <span aria-hidden="true">→</span>;
}

export default function Main() {
  return (
    <main id="main-content" tabIndex={-1}>
      <Banner />

      <section className="manifestations section" id="manifestacoes">
        <div className="section-heading">
          <div>
            <h2>Cultura, memória e identidade</h2>

            <p>
              Conheça as manifestações, tradições e referências que preservam a
              história e a identidade de Limoeiro do Norte.
            </p>
          </div>
        </div>

        <div className="cards">
          {manifestations.map((item) => (
            <Link className="card" to={item.link} key={item.title}>
              <img
                className={
                  item.title === "Boi Pai do Campo"
                    ? "boi-card-image"
                    : item.title === "Patrimônio Material"
                      ? "patrimonio-material-card-image"
                      : undefined
                }
                src={item.image}
                alt={item.title}
                loading="lazy"
                decoding="async"
              />

              <div className="card-body">
                <span className="card-line"></span>

                <h3>{item.title}</h3>

                <p>{item.description}</p>

                <span className="card-cta">
                  Conhecer manifestação <Arrow />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section className="about section" id="sobre">
        <div className="about-copy">
          <h2>
            Sobre <em>O Patrimônio</em>
          </h2>

          <p>
            O Patrimônio é um portal dedicado à valorização e divulgação da
            cultura de Limoeiro do Norte, reunindo suas manifestações, histórias
            e tradições.
          </p>

          <p>
            Desenvolvido como projeto acadêmico, busca criar um espaço digital
            acessível para preservar e compartilhar a memória cultural do
            município.
          </p>

          <Link className="home-about-button" to="/sobre">
            Saiba mais sobre o projeto
            <span aria-hidden="true">→</span>
          </Link>
        </div>
      </section>

      <section className="gallery-cta section" id="galeria">

        <h2>Explore o acervo e a galeria</h2>

        <p>
          Fotografias, registros históricos e documentos sobre a cultura de
          Limoeiro do Norte.
        </p>

        <div className="cta-actions">
          <Link className="button button-primary" to="/galeria">
            Ver Galeria <Arrow />
          </Link>

          <Link className="button button-outline" to="/acervo">
            Acervo Histórico <Arrow />
          </Link>
        </div>
      </section>
    </main>
  );
}
