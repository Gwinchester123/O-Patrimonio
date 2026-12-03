import { Link } from "react-router-dom";
import CharacterViewer from "../../components/CharacterViewer/CharacterViewer";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import louceirasCover from "../../assets/optimized/louceiras-cover.jpg";
import { louceirasFamilies } from "../../data/louceirasImages";
import "./Louceiras.css";

const characteristics = [
  {
    number: "01",
    title: "Saberes do cotidiano",
    description:
      "Aprendizagens e conhecimentos presentes nos relatos e nas referências do acervo.",
  },
  {
    number: "02",
    title: "Feito à mão",
    description:
      "Práticas ligadas ao fazer artesanal e aos saberes transmitidos entre gerações.",
  },
  {
    number: "03",
    title: "Identidade e território",
    description:
      "Uma expressão cultural que aproxima histórias, pessoas e o território.",
  },
];

const people = [
  {
    title: "Família Braúna",
    image: louceirasFamilies[0].images[0],
    thumbnail: louceirasFamilies[0].thumbnails[0],
  },
  {
    title: "Família Pequeno",
    image: louceirasFamilies[1].images[7],
    thumbnail: louceirasFamilies[1].thumbnails[7],
  },
];

export default function LouceirasPage() {
  return (
    <div className="louceiras-page">
      <Header />

      <main id="main-content" className="louceiras-shell" tabIndex={-1}>
        <div className="louceiras-breadcrumb">
          <Link to="/">Início</Link>
          <span aria-hidden="true">/</span>
          <Link to="/#manifestacoes">Manifestações</Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page">Louceiras</span>
        </div>

        <section className="louceiras-intro">
          <div>
            <span className="louceiras-kicker">Manifestações culturais</span>
            <h1>Louceiras</h1>
          </div>
        </section>

        <figure className="louceiras-hero">
          <img src={louceirasCover} alt="Registro da manifestação cultural Louceiras" />
        </figure>

        <section className="louceiras-history">
          <div className="louceiras-copy">
            <h2>História e origem</h2>
            <p>
              Sua trajetória reúne relatos, referências e memórias sobre a presença
              da manifestação em Limoeiro do Norte. O contexto histórico está sendo
              construído a partir de pesquisa e escuta da comunidade, sem ampliar
              fatos ainda não documentados.
            </p>
          </div>
        </section>

        <section className="louceiras-section">
          <div className="louceiras-section-heading">
            <span className="louceiras-kicker">Saberes e fazeres</span>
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
              <span className="louceiras-kicker">Memória e comunidade</span>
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
