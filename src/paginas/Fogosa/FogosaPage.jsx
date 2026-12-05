import { Link } from "react-router-dom";
import CharacterViewer from "../../components/CharacterViewer/CharacterViewer";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import fogosaCover from "../../assets/optimized/fogosa-cover.jpg";
import { fogosaFamilies } from "../../data/fogosaImages";
import "./Fogosa.css";

const families = [
  {
    title: "Família Broaria Santo Antônio",
    image: fogosaFamilies[0].images[9],
    thumbnail: fogosaFamilies[0].thumbnails[9],
  },
  {
    title: "Família Liduína Braúna",
    image: fogosaFamilies[1].images[0],
    thumbnail: fogosaFamilies[1].thumbnails[0],
  },
  {
    title: "Família César Pereira",
    image: fogosaFamilies[2].images[6],
    thumbnail: fogosaFamilies[2].thumbnails[6],
  },
];

export default function FogosaPage() {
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
          <span aria-current="page">Fogosa</span>
        </div>

        <section
          className="boi-hero boi-content-container"
          style={{ backgroundImage: `url("${fogosaCover}")` }}
          aria-labelledby="fogosa-page-title"
        >
          <div className="boi-hero-content">
            <span className="manifestation-kicker">Manifestação cultural</span>
            <h1 id="fogosa-page-title">Fogosa</h1>
            <p>
              Uma expressão cultural que mantém vivas as histórias e memórias
              das comunidades do território.
            </p>
          </div>
        </section>

        <section className="manifestation-row boi-content-container">
          <div className="boi-history-image">
            <img src={fogosaCover} alt="Registro da manifestação cultural Fogosa" />
          </div>
          <div className="manifestation-copy">
            <h2>História e origem</h2>
            <p>
              A Fogosa é uma expressão cultural marcada pela memória coletiva,
              pelos registros de vida e pela força dos símbolos que acompanham
              as comunidades do território.
            </p>
            <p>
              Sua presença materializa narrativas, experiências e tradições que
              contribuem para a preservação da identidade cultural local,
              reunindo histórias e experiências que continuam vivas na memória
              do povo.
            </p>
          </div>
        </section>

        <section className="manifestation-section manifestation-characters boi-content-container">
          <h2>Famílias Relacionadas</h2>
          <CharacterViewer
            characters={families}
            gridClassName="manifestation-person-grid fogosa-family-grid"
            cardClassName="manifestation-person-card"
            imageClassName="manifestation-person-figure"
            titleTag="strong"
          />
        </section>

        <section
          className="boi-gallery-feature boi-content-container"
          aria-labelledby="fogosa-gallery-title"
        >
          <div className="boi-gallery-copy">
            <span className="manifestation-kicker">Registros fotográficos</span>
            <h2 id="fogosa-gallery-title">A Fogosa em imagens</h2>
            <p>
              Explore os registros da Fogosa reunidos na galeria do projeto.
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
