import { Link } from "react-router-dom";
import CharacterViewer from "../../components/CharacterViewer/CharacterViewer";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import fogosaCover from "../../assets/optimized/fogosa-cover.jpg";
import { fogosaFamilies } from "../../data/fogosaImages";
import "./Fogosa.css";

const characteristics = [
  {
    number: "01",
    title: "Encontro comunitário",
    description:
      "Práticas, histórias e memórias que fortalecem os registros, relatos e referências do acervo.",
  },
  {
    number: "02",
    title: "Memória viva",
    description:
      "Uma tradição que segue sendo lembrada e compartilhada por registros, relatos e referências do acervo.",
  },
  {
    number: "03",
    title: "Patrimônio cultural",
    description:
      "Uma expressão local que ajuda a preservar histórias, registros e referências da comunidade.",
  },
];

const people = [
  { title: "Família Broaria Santo Antônio", image: fogosaFamilies[0].images[9] },
  { title: "Família Lidiona Brauna", image: fogosaFamilies[1].images[0] },
  { title: "Família Cesar Pereira", image: fogosaFamilies[2].images[6] },
];

export default function FogosaPage() {
  return (
    <div className="louceiras-page">
      <Header />

      <main id="main-content" className="louceiras-shell" tabIndex={-1}>
        <div className="louceiras-breadcrumb">
          <Link to="/">Início</Link>
          <span aria-hidden="true">/</span>
          <Link to="/#manifestacoes">Manifestações</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Fogosa</span>
        </div>

        <section className="louceiras-intro">
          <div>
            <span className="louceiras-kicker">Manifestação cultural</span>
            <h1>Fogosa</h1>
          </div>
        </section>

        <figure className="louceiras-hero">
          <img src={fogosaCover} alt="Registro da manifestação cultural Fogosa" />
        </figure>

        <section className="louceiras-history">
          <div className="louceiras-copy">
            <span className="louceiras-kicker">Contexto</span>
            <h2>História e origem</h2>
            <p>
              A Fogosa é uma expressão cultural marcada pela memória coletiva,
              pelos registros de vida e pela força dos símbolos que acompanham as
              comunidades do território.
            </p>
            <p>
              Sua presença materializa narrativas, experiências e tradições que
              contribuem para a preservação da identidade cultural local, reunindo
              histórias e experiências que continuam vivas na memória do povo.
            </p>
          </div>

        </section>

        <section className="louceiras-section">
          <div className="louceiras-section-heading">
            <span className="louceiras-kicker">Leitura cultural</span>
            <h2>Características e importância</h2>
            <p>
              Aspectos gerais que ajudam a organizar a pesquisa e os registros mais
              relevantes de explorar.
            </p>
          </div>

          <div className="louceiras-characteristics">
            {characteristics.map((item) => (
              <article className="louceiras-characteristic" key={item.number}>
                <span>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="louceiras-section">
          <div className="louceiras-section-heading louceiras-people-heading">
            <div>
              <span className="louceiras-kicker">Pessoas e memórias</span>
              <h2>Personagens relacionados</h2>
            </div>
          </div>

          <CharacterViewer
            characters={people}
            gridClassName="louceiras-people"
            cardClassName="louceiras-person"
            imageClassName="louceiras-person-avatar"
          />
        </section>

      </main>

      <Footer />
    </div>
  );
}
