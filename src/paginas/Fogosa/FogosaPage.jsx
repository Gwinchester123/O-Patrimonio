import { Link } from "react-router-dom";
import CharacterViewer from "../../components/CharacterViewer/CharacterViewer";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import fogosaCover from "../../assets/optimized/fogosa-cover.jpg";
import { fogosaFamilies } from "../../data/fogosaImages";
import "./Fogosa.css";

const fogosaHistoryImage = fogosaFamilies[1].images[0];

const families = [
  {
    title: "Família Broaria Santo Antônio",
    image: fogosaFamilies[0].images[9],
    thumbnail: fogosaFamilies[0].thumbnails[9],
  },
  {
    title: "Família Liduína Braúna",
    image: fogosaHistoryImage,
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

        <section className="manifestation-row fogosa-history-row boi-content-container">
          <div className="manifestation-copy fogosa-history-copy">
            <div className="boi-history-image fogosa-history-image">
              <img src={fogosaHistoryImage} alt="Artesã preparando fogosas" />
            </div>
            <h2>História e origem</h2>
            <p>
              A fogosa é um doce feito com farinha de mandioca, açúcar e leite
              de coco, podendo levar também coco, conforme a receita.
              Tradicional de Limoeiro do Norte, integra a cultura alimentar da
              cidade e está especialmente presente nas festas de Santa Luzia,
              Natal e Ano Novo e no período junino.
            </p>
            <p>
              Na rua do Mercado Central, conhecido como mercado das frutas, por
              trás do mercado da carne, famílias tradicionais de Limoeiro do
              Norte produziam e vendiam broas e fogosas no dia da virada do ano,
              mantendo um costume ligado às celebrações de fim de ano.
            </p>
            <p>
              O doce também é muito consumido nos meses de junho e julho,
              durante os festejos de São João. No município, há famílias
              produtoras que concentram a fabricação de broas e fogosas nessas
              épocas. Além dessa produção sazonal, existem fábricas que
              produzem durante todo o ano, permitindo que a fogosa também seja
              encontrada em supermercados.
            </p>
            <p>
              Os primeiros registros de fabricação da fogosa em Limoeiro do
              Norte remontam a aproximadamente 1930, com uma família da
              comunidade da Ilha. Além dessa comunidade, a produção também está
              presente na Cidade Alta, no Córrego de Areia e na Boa Fé,
              localidades distantes entre si. Essa distribuição demonstra a
              descentralização da produção e a presença da fogosa em diferentes
              espaços do município.
            </p>
            <p>
              Com o intuito de resgatar e valorizar a tradição das feiras de
              broas e fogosas realizadas no período de fim de ano, a Secretaria
              de Cultura e Turismo de Limoeiro do Norte (Secult) promoveu, em
              2025, a primeira Festa da Fogosa. O evento reuniu famílias
              produtoras e fabricantes na praça da cidade, com uma ampla
              estrutura de feira, conferindo maior destaque e visibilidade a
              essa tradição local. As produções audiovisuais também
              contribuíram para ampliar seu alcance, aproximando jovens e
              adolescentes que ainda não conheciam, embora fizesse parte da
              história do próprio município.
            </p>
            <p>
              A primeira edição contou com 20 barracas ocupadas e foi realizada
              em um único dia. Para 2026, a proposta da segunda edição já reúne
              mais de 20 inscrições de produtores caseiros e fabricantes. Esse
              crescimento revela que a tradição da broa e da fogosa é ainda
              mais ampla do que se imaginava, fortalecendo o sentimento de
              pertencimento e o reconhecimento da riqueza cultural de Limoeiro
              do Norte.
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
            <Link className="boi-gallery-link" to="/galeria?categoria=fogosa">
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
