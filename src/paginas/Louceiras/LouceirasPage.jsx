import { useRef, useState } from "react";
import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import ImageViewer from "../../components/ImageViewer/ImageViewer";
import louceirasCover from "../../assets/optimized/louceiras-cover.jpg";
import { louceirasFamilies } from "../../data/louceirasImages";
import "./Louceiras.css";

const braunaImage = louceirasFamilies[0].images[0];
const pequenoImage = louceirasFamilies[1].images[7];

const familyImages = [
  { src: pequenoImage, alt: "Família Pequeno" },
  { src: braunaImage, alt: "Família Braúna" },
];

export default function LouceirasPage() {
  const [selectedFamilyImageIndex, setSelectedFamilyImageIndex] =
    useState(null);
  const familyPhotoOpenerRef = useRef(null);

  const openFamilyImage = (index, event) => {
    familyPhotoOpenerRef.current = event.currentTarget;
    setSelectedFamilyImageIndex(index);
  };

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
              Em Córrego de Areia, a produção de louças de barro é mantida viva
              por famílias que aprenderam o ofício com seus pais e transmitem
              seus conhecimentos entre gerações. O trabalho das artesãs reúne
              tradição, identidade cultural e uma importante fonte de renda
              para a comunidade.
            </p>
          </div>
        </section>

        <section
          className="manifestation-row louceiras-family-row boi-content-container"
          aria-labelledby="familia-pequeno-title"
        >
          <div className="manifestation-copy louceiras-family-copy">
            <button
              className="louceiras-family-photo louceiras-family-photo-right"
              type="button"
              aria-label="Ampliar foto da Família Pequeno"
              aria-haspopup="dialog"
              onClick={(event) => openFamilyImage(0, event)}
            >
              <img
                src={pequenoImage}
                alt=""
                aria-hidden="true"
              />
            </button>
            <h2 id="familia-pequeno-title">Família Pequeno</h2>
            <p>
              Na comunidade de Córrego de Areia, a família Pequeno mantém viva
              a arte da produção de louças de barro. Formada pelas irmãs Lúcia,
              Maria e Raimunda Pequeno, a família recebeu do pai — considerado
              um dos primeiros artesãos da região — os conhecimentos e as
              técnicas da fabricação artesanal de peças em barro.
            </p>
            <p>
              Entre as irmãs, destaca-se Mestra Lúcia Pequeno, reconhecida em
              2004 pelo Governo do Estado do Ceará como Tesouro Vivo da Cultura
              Popular, em reconhecimento à sua trajetória e à contribuição para
              a preservação dos saberes tradicionais.
            </p>
            <p>
              Ao longo da vida, as irmãs dedicaram-se à produção de panelas,
              pratos, talheres e outros utensílios domésticos. A atividade é
              uma expressão cultural transmitida entre gerações e a principal
              fonte de sustento da família.
            </p>
            <p>
              As artesãs também comercializaram e expuseram suas peças em
              diferentes espaços e iniciativas, incluindo vendas e parcerias
              por meio da CEART (Centro de Artesanato do Ceará) e atividades
              comerciais vinculadas ao Projeto Rondon no estado do Ceará.
            </p>
            <p>
              A história das irmãs Pequeno evidencia a importância da
              transmissão dos saberes tradicionais e da valorização do
              artesanato como expressão da identidade cultural de Córrego de
              Areia. Com o trabalho no barro, preservam técnicas e conhecimentos
              herdados do pai e mantêm viva uma tradição que integra a memória,
              a cultura e a história da comunidade.
            </p>
          </div>
        </section>

        <section
          className="manifestation-row louceiras-family-row boi-content-container"
          aria-labelledby="familia-brauna-title"
        >
          <div className="manifestation-copy louceiras-family-copy">
            <button
              className="louceiras-family-photo"
              type="button"
              aria-label="Ampliar foto da Família Braúna"
              aria-haspopup="dialog"
              onClick={(event) => openFamilyImage(1, event)}
            >
              <img
                src={braunaImage}
                alt=""
                aria-hidden="true"
              />
            </button>
            <h2 id="familia-brauna-title">Família Braúna</h2>
            <p>
              Na comunidade de Córrego de Areia, as irmãs Veranilde, Ercília e
              Avelanda Braúna compartilham uma trajetória marcada pela tradição
              da produção artesanal de peças em barro. Além de utensílios
              domésticos, como panelas e pratos, também fazem artesanato
              decorativo, incluindo bonecos, enfeites e outras peças
              ornamentais.
            </p>
            <p>
              As irmãs tiveram contato com o barro ainda na infância, por volta
              dos nove anos, quando aprenderam o ofício com os pais. Ao longo
              dos anos, desenvolveram suas habilidades e mantiveram a tradição
              de comercializar suas peças no centro de Limoeiro do Norte,
              deslocando-se da comunidade para vender sua produção.
            </p>
            <p>
              Essa prática continua viva: as artesãs participam da feira
              principal de Limoeiro do Norte, realizada aos sábados pela manhã,
              onde expõem e comercializam seus trabalhos. A feira gera renda e
              aproxima a população da produção artesanal e dos conhecimentos
              tradicionais da comunidade.
            </p>
            <p>
              Atualmente, as três irmãs continuam produzindo peças de barro e
              já transmitiram parte de seus conhecimentos a outras pessoas.
              Veranilde Braúna, por exemplo, confecciona suas peças junto com o
              marido, que também aprendeu o ofício e se tornou artesão.
            </p>
          </div>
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
        <ImageViewer
          images={familyImages}
          selectedIndex={selectedFamilyImageIndex}
          onClose={() => setSelectedFamilyImageIndex(null)}
          onSelect={setSelectedFamilyImageIndex}
          openerRef={familyPhotoOpenerRef}
          ariaLabel="Fotos das famílias louceiras"
          closeLabel="Fechar imagem"
          previousLabel="Imagem anterior"
          nextLabel="Próxima imagem"
        />
      </main>

      <Footer />
    </div>
  );
}
