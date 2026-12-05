import { Link } from "react-router-dom";
import CharacterViewer from "../../components/CharacterViewer/CharacterViewer";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import louceirasCover from "../../assets/optimized/louceiras-cover.jpg";
import { louceirasFamilies } from "../../data/louceirasImages";
import "./Louceiras.css";

const families = [
  {
    title: louceirasFamilies[0].title,
    image: louceirasFamilies[0].images[0],
    thumbnail: louceirasFamilies[0].thumbnails[0],
  },
  {
    title: louceirasFamilies[1].title,
    image: louceirasFamilies[1].images[7],
    thumbnail: louceirasFamilies[1].thumbnails[7],
  },
];

export default function LouceirasPage() {
  return (
    <div className="manifestation-page">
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
          <span aria-current="page">Louceiras</span>
        </div>

        <section
          className="boi-hero boi-content-container"
          style={{ backgroundImage: `url("${louceirasCover}")` }}
          aria-labelledby="louceiras-page-title"
        >
          <div className="boi-hero-content">
            <span className="manifestation-kicker">Manifestação cultural</span>
            <h1 id="louceiras-page-title">Louceiras</h1>
            <p>
              Saberes artesanais e memórias compartilhadas entre gerações em
              Limoeiro do Norte.
            </p>
          </div>
        </section>

        <section className="manifestation-row boi-content-container">
          <div className="boi-history-image">
            <img src={louceirasCover} alt="Louceiras de Limoeiro do Norte" />
          </div>
          <div className="manifestation-copy">
            <h2>História e origem</h2>
            <p>
              Sua trajetória reúne relatos, referências e memórias sobre a
              presença da manifestação em Limoeiro do Norte. O contexto
              histórico está sendo construído a partir de pesquisa e escuta da
              comunidade, sem ampliar fatos ainda não documentados.
            </p>
          </div>
        </section>

        <section className="manifestation-section manifestation-characters boi-content-container">
          <h2>Famílias Relacionadas</h2>
          <CharacterViewer
            characters={families}
            gridClassName="manifestation-person-grid louceiras-family-grid"
            cardClassName="manifestation-person-card"
            imageClassName="manifestation-person-figure"
            titleTag="strong"
          />
        </section>

        <section
          className="boi-gallery-feature boi-content-container"
          aria-labelledby="louceiras-gallery-title"
        >
          <div className="boi-gallery-copy">
            <span className="manifestation-kicker">Registros fotográficos</span>
            <h2 id="louceiras-gallery-title">Saberes em imagens</h2>
            <p>
              Explore os registros das Louceiras reunidos na galeria do projeto.
            </p>
            <Link className="boi-gallery-link" to="/galeria">
              Explorar galeria <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <div className="manifestation-actions boi-content-container">
          <Link className="button button-primary" to="/">
            Voltar para a home
          </Link>
        </div>
      </main>

      <Footer />
    </div>
  );
}
