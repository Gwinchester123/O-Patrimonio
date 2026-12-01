import { useRef, useState } from "react";
import ImageViewer from "../../components/ImageViewer/ImageViewer";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import "./Galeria.css";
import boiPaiDoCampo from "../../assets/Boi da Faceira em Festa Noturna.png";
import louceiras from "../../assets/louceiras.jpeg";
import patrimonioMaterial from "../../assets/header_1280x560.png";

const brincantesPhotos = import.meta.glob(
  "../../imagens/Brincantes do Boi/*.{jpg,jpeg,png}",
  { eager: true, import: "default" },
);

const fogosaFamilyPhotos = import.meta.glob(
  "../../imagens/Fogosa/*/*.{jpg,jpeg,JPG,png}",
  { eager: true, import: "default" },
);

const repeatedPhotoNames = new Set([
  "Foto21",
  "Foto66",
  "Foto61",
  "Foto65",
  "Foto52",
  "Foto44",
]);

const naturalPhotoPathSort = ([pathA], [pathB]) =>
  pathA.localeCompare(pathB, undefined, {
    numeric: true,
    sensitivity: "base",
  });

const filters = ["Todos", "Boi Pai do Campo", "Louceiras", "Fogosa", "Patrimônio Material"];

const galleryEntries = [
  ...Object.entries(brincantesPhotos)
    .filter(([path]) => {
      const fileName = path.split("/").pop().replace(/\.[^.]+$/, "");
      return !repeatedPhotoNames.has(fileName);
    })
    .sort(naturalPhotoPathSort)
    .map(([path, image], index) => {
      const fileName = path.split("/").pop().replace(/\.[^.]+$/, "");
      const title = fileName
        .replace(/[_-]+/g, " ")
        .replace(/\s+/g, " ")
        .trim();

      return {
        category: "Boi Pai do Campo",
        title: title.charAt(0).toUpperCase() + title.slice(1),
        type: "Fotografia",
        meta: `Brincante ${index + 1}`,
        image,
        imageAlt: `Brincante do Boi: ${fileName}`,
        imageClassName: "gallery-card-boi-image",
        link: "/boi-pai-do-campo",
      };
    }),
  ...Object.entries(fogosaFamilyPhotos)
    .sort(naturalPhotoPathSort)
    .map(([path, image], index) => {
      const familyName = path
        .split("/")
        .slice(-2, -1)[0]
        .replace(/^Familia\s+\d+\s+-\s*/i, "")
        .trim();

      return {
        category: "Fogosa",
        title: familyName,
        type: "Fotografia",
        meta: `Registro ${index + 1}`,
        image,
        imageAlt: `Fogosa - ${familyName}`,
        caption: familyName,
        link: "/fogosa",
      };
    }),
  { category: "Louceiras", title: "Registro fotográfico da manifestação", type: "Fotografia", meta: "Registro 05", image: louceiras, link: "/louceiras" },
  { category: "Patrimônio Material", title: "Registro fotográfico do patrimônio", type: "Fotografia", meta: "Registro 01", image: patrimonioMaterial, link: "/patrimonio-material" },
  { category: "Patrimônio Material", title: "Registro fotográfico do patrimônio", type: "Fotografia", meta: "Registro 04", image: patrimonioMaterial, link: "/patrimonio-material" },
  { category: "Louceiras", title: "Registro audiovisual da manifestação", type: "Vídeo", meta: "Registro 03", image: louceiras, link: "/louceiras" },
  { category: "Patrimônio Material", title: "Registro audiovisual do patrimônio", type: "Vídeo", meta: "Registro 02", image: patrimonioMaterial, link: "/patrimonio-material" },
  { category: "Patrimônio Material", title: "Registro fotográfico do patrimônio", type: "Fotografia", meta: "Registro 05", image: patrimonioMaterial, link: "/patrimonio-material" },
  { category: "Louceiras", title: "Registro fotográfico da manifestação", type: "Fotografia", meta: "Registro 01", image: louceiras, link: "/louceiras" },
  { category: "Patrimônio Material", title: "Documento relacionado ao patrimônio", type: "Documento", meta: "Registro 03", image: patrimonioMaterial, link: "/patrimonio-material" },
  { category: "Patrimônio Material", title: "Registro fotográfico do patrimônio", type: "Fotografia", meta: "Registro 06", image: patrimonioMaterial, link: "/patrimonio-material" },
  { category: "Louceiras", title: "Registro audiovisual da manifestação", type: "Vídeo", meta: "Registro 06", image: louceiras, link: "/louceiras" },
  { category: "Louceiras", title: "Registro fotográfico da manifestação", type: "Fotografia", meta: "Registro 02", image: louceiras, link: "/louceiras" },
  { category: "Louceiras", title: "Registro fotográfico da manifestação", type: "Fotografia", meta: "Registro 04", image: louceiras, link: "/louceiras" },
];

export default function GalleryPage() {
  const [activeFilter, setActiveFilter] = useState("Todos");
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const imageOpenerRef = useRef(null);
  const itemsPerPage = 6;

  const filteredEntries =
    activeFilter === "Todos"
      ? galleryEntries
      : galleryEntries.filter((entry) => entry.category === activeFilter);
  const selectedEntry =
    selectedImageIndex === null ? null : filteredEntries[selectedImageIndex];

  const totalPages = Math.max(1, Math.ceil(filteredEntries.length / itemsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const visibleEntries = filteredEntries.slice((safePage - 1) * itemsPerPage, safePage * itemsPerPage);
  const visiblePageCount = Math.min(5, totalPages);
  const firstVisiblePage = Math.max(
    1,
    Math.min(
      safePage - Math.floor(visiblePageCount / 2),
      totalPages - visiblePageCount + 1,
    ),
  );
  const visiblePages = Array.from(
    { length: visiblePageCount },
    (_, index) => firstVisiblePage + index,
  );
  const lastVisiblePage = firstVisiblePage + visiblePageCount - 1;
  const pageItems = [
    ...(firstVisiblePage > 1
      ? [1, ...(firstVisiblePage > 2 ? ["start-ellipsis"] : [])]
      : []),
    ...visiblePages,
    ...(lastVisiblePage < totalPages
      ? [...(lastVisiblePage < totalPages - 1 ? ["end-ellipsis"] : []), totalPages]
      : []),
  ];

  const handleFilterChange = (filter) => {
    setActiveFilter(filter);
    setCurrentPage(1);
    setSelectedImageIndex(null);
  };

  const handlePageChange = (page) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages));
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  return (
    <div className="gallery-page">
      <Header />

      <main id="main-content" className="gallery-shell" tabIndex={-1}>
        <div className="gallery-header">
          <div className="gallery-heading">
            <span className="gallery-kicker">GALERIA</span>
            <h1>Imagens e vídeos da cultura local</h1>
          </div>

        </div>

        <p className="gallery-intro">
          Selecione um filtro para encontrar imagens e vídeos de cada tradição local.
        </p>

        <div className="gallery-toolbar">
          <span className="gallery-label">Filtrar por:</span>

          <div className="gallery-filters" aria-label="Filtros da galeria">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                className={filter === activeFilter ? "filter-button active" : "filter-button"}
                aria-pressed={filter === activeFilter}
                onClick={() => handleFilterChange(filter)}
              >
                {filter}
              </button>
            ))}
          </div>
        </div>

        <div className="gallery-grid">
          {visibleEntries.map((entry, index) => (
            <article
              className="gallery-card"
              key={`${entry.category}-${entry.meta}-${index}`}
            >
              <div className="gallery-card-top">
                <span className="gallery-card-tag">
                  {entry.category === "Fogosa" ? entry.caption ?? entry.category : entry.category}
                </span>
              </div>

              <div className="gallery-card-thumb">
                <button
                  className="gallery-card-image-link"
                  type="button"
                  aria-label={`Abrir imagem: ${entry.title}`}
                  onClick={(event) => {
                    imageOpenerRef.current = event.currentTarget;
                    setSelectedImageIndex((safePage - 1) * itemsPerPage + index);
                  }}
                >
                  <img
                    className={entry.imageClassName}
                    src={entry.image}
                    alt={entry.imageAlt ?? entry.title}
                  />
                </button>
              </div>

              <div className="gallery-card-body">
                <button
                  className="gallery-card-link"
                  type="button"
                  onClick={(event) => {
                    imageOpenerRef.current = event.currentTarget;
                    setSelectedImageIndex((safePage - 1) * itemsPerPage + index);
                  }}
                >
                  Abrir / ampliar
                </button>
              </div>
            </article>
          ))}
        </div>

        <nav className="gallery-pagination" aria-label="Paginação da galeria">
          <button
            type="button"
            className="page-button page-button-prev"
            aria-label="Página anterior"
            onClick={() => handlePageChange(safePage - 1)}
            disabled={safePage === 1}
          >
            ← Anterior
          </button>

          <div className="page-number-group">
            {pageItems.map((item) =>
              typeof item === "number" ? (
                <button
                  key={item}
                  type="button"
                  className={item === safePage ? "page-number active" : "page-number"}
                  aria-label={`Ir para a página ${item}`}
                  aria-current={item === safePage ? "page" : undefined}
                  onClick={() => handlePageChange(item)}
                >
                  {item}
                </button>
              ) : (
                <span key={item} className="page-ellipsis" aria-hidden="true">
                  …
                </span>
              ),
            )}
          </div>

          <button
            type="button"
            className="page-button page-button-next"
            aria-label="Próxima página"
            onClick={() => handlePageChange(safePage + 1)}
            disabled={safePage === totalPages}
          >
            Próxima →
          </button>
        </nav>

      </main>

      <ImageViewer
        images={filteredEntries.map((entry) => ({
          src: entry.image,
          alt: entry.imageAlt ?? entry.title,
          caption: entry.caption,
        }))}
        selectedIndex={selectedImageIndex}
        onClose={() => setSelectedImageIndex(null)}
        onSelect={setSelectedImageIndex}
        openerRef={imageOpenerRef}
        ariaLabel={selectedEntry?.title}
      />

      <Footer />
    </div>
  );
}
