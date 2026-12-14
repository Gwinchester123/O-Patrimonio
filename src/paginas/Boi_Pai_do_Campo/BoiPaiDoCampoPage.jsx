import { Link } from "react-router-dom";
import "./Boi_Pai_do_Campo.css";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import CharacterViewer from "../../components/CharacterViewer/CharacterViewer";

import mestreChico from "../../assets/optimized/mestre-chico.jpg";
import nossoBoi from "../../assets/optimized/nosso-boi.jpg";

import mestreChicoCard from "../../assets/optimized/mestre-chico-card.jpg";
import doutorBoiCatirinaCard from "../../imagens/Boi_Pai_do_Campo/Personagens Relacionados/Dr do Boi e Catirina.jpeg";
import boiFigura from "../../assets/optimized/boi-personagem.jpg";
import mapaPersonagens from "../../assets/optimized/mapa-personagens.jpg";

const personagens = [
  { nome: "Boi Pai do Campo", imagem: nossoBoi },
  { nome: "Mestre Chico", imagem: mestreChicoCard },
  { nome: "Dr. Boi e Catirina", imagem: doutorBoiCatirinaCard },
  { nome: "Cordão de Índios", imagem: boiFigura },
  { nome: "Cordão Vermelho", imagem: mapaPersonagens },
  {
    nome: "Cordão Azul",
    imagem:
      "https://res.cloudinary.com/nmvcfqcp/image/upload/v1797255031/Cord%C3%A3o_Azul.png",
  },
];

const videos = [
  { id: "ZsdBxKsUSEI", title: "Vídeo do Boi Pai do Campo 1" },
  { id: "NI51oaLPP2A", title: "Vídeo do Boi Pai do Campo 2" },
  { id: "hraeDwQihq4", title: "Vídeo do Boi Pai do Campo 3" },
  { id: "DGPtkb6u0l8", title: "Vídeo do Boi Pai do Campo 4" },
  { id: "uPd7uysCLZs", title: "Vídeo do Boi Pai do Campo 5" },
];

export default function BoiPaiDoCampoPage() {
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
          <span aria-current="page">Boi Pai do Campo</span>
        </div>

        <section
          className="boi-hero boi-content-container"
          style={{
            backgroundImage:
              'url("https://res.cloudinary.com/nmvcfqcp/image/upload/w_1920,c_limit,f_auto,q_auto/v1797187972/Boi_da_Faceira_em_Festa_Noturna.png")',
          }}
          aria-labelledby="boi-page-title"
        >
          <div className="boi-hero-content">
            <span className="manifestation-kicker">
              Manifestação cultural
            </span>
            <h1 id="boi-page-title">Boi Pai do Campo</h1>
            <p>
              Uma tradição comunitária que atravessa gerações
            </p>
          </div>
        </section>

        <section className="manifestation-row boi-content-container">
          <div className="boi-history-image">
            <img
              src={mestreChico}
              alt="Mestre Chico, do Boi Pai do Campo"
              loading="lazy"
              decoding="async"
            />
          </div>
          <div className="manifestation-copy boi-history-copy">
            <h2>História e origem</h2>
            <p>
              O Boi Pai do Campo surgiu em 1980, na comunidade de Faceira, a
              partir da iniciativa de João Vicente da Costa, conhecido como João
              Caboclo, e seu sobrinho Francisco das Chagas da Costa, o Mestre
              Chico. A manifestação tem suas origens nas antigas brincadeiras de
              bumba meu boi trazidas ao Vale do Jaguaribe por trabalhadores
              baianos no início do século XX.
            </p>
            <p>
              Após o falecimento de João Caboclo, em 2002, Mestre Chico assumiu
              a missão de dar continuidade à tradição, contando com o apoio e a
              participação da comunidade. Com aproximadamente 25 brincantes, o
              folguedo reúne personagens como o boi, a burrinha, o bode, a ema e
              o jaguá, acompanhados por músicas e ritmos tradicionais que dão
              vida à brincadeira.
            </p>
            <p>
              Em 2005, Mestre Chico recebeu do Governo do Estado do Ceará o
              título de Tesouro Vivo da Cultura Tradicional Cearense,
              reconhecimento da importância de seu trabalho na preservação dessa
              manifestação popular.
            </p>
            <p>
              Ao longo dos anos, o Boi Pai do Campo tornou-se parte da
              identidade cultural de Faceira, representando a união, a memória e
              a alegria de uma comunidade que mantém viva essa tradição de
              geração em geração.
            </p>
          </div>
        </section>

        <section className="manifestation-section manifestation-characters boi-content-container">
          <h2>Personagens relacionados</h2>
          <CharacterViewer
            characters={personagens}
            gridClassName="manifestation-person-grid"
            cardClassName="manifestation-person-card"
            imageClassName="manifestation-person-figure"
            titleTag="strong"
          />
        </section>

        <section
          className="boi-gallery-feature boi-content-container"
          aria-labelledby="boi-gallery-title"
        >
          <div className="boi-gallery-copy">
            <span className="manifestation-kicker">Registros fotográficos</span>
            <h2 id="boi-gallery-title">A tradição em imagens</h2>
            <p>
              Explore os registros do Boi Pai do Campo reunidos na galeria do
              projeto.
            </p>
            <Link
              className="boi-gallery-link"
              to="/galeria?categoria=boi-pai-do-campo"
            >
              Explorar galeria <span aria-hidden="true">→</span>
            </Link>
          </div>
        </section>

        <section className="manifestation-section manifestation-videos boi-content-container">
          <div className="boi-section-heading">
            <h2>Vídeos</h2>
          </div>
          <div
            className="manifestation-video-grid"
            aria-label="Vídeos do Boi Pai do Campo"
          >
            {videos.map((video) => (
              <article className="manifestation-video-card" key={video.id}>
                <iframe
                  src={`https://www.youtube-nocookie.com/embed/${video.id}`}
                  title={video.title}
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                />
              </article>
            ))}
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
