import { useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import ImageViewer from "../../components/ImageViewer/ImageViewer";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import {
  boiPaiDoCampoImageUrls,
  boiPaiDoCampoThumbnailUrls,
  boiPaiDoCampoViewerUrls,
} from "../../data/boiPaiDoCampoImages";
import { fogosaFamilies } from "../../data/fogosaImages";
import { louceirasFamilies } from "../../data/louceirasImages";
import "./Galeria.css";
import patrimonioMaterial from "../../assets/optimized/foto_card_patrimonio_material.jpg";
const brincantesPhotos = Object.entries(boiPaiDoCampoImageUrls);
const familiesByCategory = {
  Fogosa: fogosaFamilies,
  Louceiras: louceirasFamilies,
};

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
const filterSlugs = {
  "Boi Pai do Campo": "boi-pai-do-campo",
  Louceiras: "louceiras",
  Fogosa: "fogosa",
  "Patrimônio Material": "patrimonio-material",
};
const filtersBySlug = Object.fromEntries(
  Object.entries(filterSlugs).map(([filter, slug]) => [slug, filter]),
);

const shuffleEntries = (entries) => {
  const shuffledEntries = [...entries];
  for (let index = shuffledEntries.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffledEntries[index], shuffledEntries[randomIndex]] = [
      shuffledEntries[randomIndex],
      shuffledEntries[index],
    ];
  }
  return shuffledEntries;
};

const galleryEntries = [
  ...brincantesPhotos
    .filter(([path]) => {
      const fileName = path.replace(/\.[^.]+$/, "");
      return !repeatedPhotoNames.has(fileName);
    })
    .sort(naturalPhotoPathSort)
    .map(([path, image], index) => {
      const fileName = path.replace(/\.[^.]+$/, "");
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
        thumbnail: boiPaiDoCampoThumbnailUrls[path],
        viewerImage: boiPaiDoCampoViewerUrls[path],
        imageAlt: `Brincante do Boi: ${fileName}`,
        imageClassName: "gallery-card-boi-image",
        link: "/boi-pai-do-campo",
      };
    }),
  ...fogosaFamilies.flatMap((family) =>
    family.images.map((image, index) => ({
      category: "Fogosa",
      familyId: family.id,
      title: `${family.title} - Registro ${String(index + 1).padStart(2, "0")}`,
      type: "Fotografia",
      meta: `${family.id}-${index + 1}`,
      image,
      thumbnail: family.thumbnails[index],
      viewerImage: family.viewerImages[index],
      imageAlt: `${family.title} - Foto ${String(index + 1).padStart(2, "0")}`,
      caption: family.title,
      link: "/fogosa",
    })),
  ),
  ...louceirasFamilies.flatMap((family) =>
    family.images.map((image, index) => ({
      category: "Louceiras",
      familyId: family.id,
      title: `${family.title} - Registro ${String(index + 1).padStart(2, "0")}`,
      type: "Fotografia",
      meta: `${family.id}-${index + 1}`,
      image,
      thumbnail: family.thumbnails[index],
      viewerImage: family.viewerImages[index],
      imageAlt: `${family.title} - Foto ${String(index + 1).padStart(2, "0")}`,
      imageClassName: "gallery-card-louceiras-image",
      caption: family.title,
      link: "/louceiras",
    })),
  ),
  { category: "Patrimônio Material", title: "Registro fotográfico do patrimônio", type: "Fotografia", meta: "Registro 01", image: patrimonioMaterial, link: "/patrimonio-material" },
  { category: "Patrimônio Material", title: "Registro fotográfico do patrimônio", type: "Fotografia", meta: "Registro 04", image: patrimonioMaterial, link: "/patrimonio-material" },
  { category: "Patrimônio Material", title: "Registro fotográfico do patrimônio", type: "Fotografia", meta: "Registro 05", image: patrimonioMaterial, link: "/patrimonio-material" },
  { category: "Patrimônio Material", title: "Registro fotográfico do patrimônio", type: "Fotografia", meta: "Registro 06", image: patrimonioMaterial, link: "/patrimonio-material" },
];

export default function GalleryPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeFilter =
    filtersBySlug[searchParams.get("categoria")] ?? "Todos";
  const [randomizedEntries] = useState(() => shuffleEntries(galleryEntries));
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedImageIndex, setSelectedImageIndex] = useState(null);
  const imageOpenerRef = useRef(null);
  const itemsPerPage = 6;

  const filteredEntries =
    activeFilter === "Todos"
      ? randomizedEntries
      : galleryEntries.filter((entry) => entry.category === activeFilter);
  const activeFamilies = familiesByCategory[activeFilter];
  const selectedEntry =
    selectedImageIndex === null ? null : filteredEntries[selectedImageIndex];

  const totalPages =
    activeFamilies
      ? activeFamilies.length
      : Math.max(1, Math.ceil(filteredEntries.length / itemsPerPage));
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
    if (filter === "Todos") {
      setSearchParams({}, { replace: true });
    } else {
      setSearchParams({ categoria: filterSlugs[filter] }, { replace: true });
    }
    setCurrentPage(1);
    setSelectedImageIndex(null);
  };

  const handlePageChange = (page) => {
    setCurrentPage(Math.min(Math.max(page, 1), totalPages));
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  };

  const renderGalleryCard = (
    entry,
    index,
    loadEagerly = false,
    prioritize = false,
  ) => (
    <article
      className="gallery-card"
      key={`${entry.category}-${entry.meta}-${index}`}
    >
      <div className="gallery-card-top">
        <span className="gallery-card-tag">
          {entry.familyId ? entry.caption ?? entry.category : entry.category}
        </span>
      </div>

      <div className="gallery-card-thumb">
        <button
          className="gallery-card-image-link"
          type="button"
          aria-label={`Abrir imagem: ${entry.title}`}
          onClick={(event) => {
            imageOpenerRef.current = event.currentTarget;
            setSelectedImageIndex(index);
          }}
        >
          <img
            className={entry.imageClassName}
            src={entry.thumbnail ?? entry.image}
            alt={entry.imageAlt ?? entry.title}
            loading={loadEagerly ? "eager" : "lazy"}
            decoding={prioritize ? "sync" : "async"}
            fetchPriority={prioritize ? "high" : "auto"}
          />
        </button>
      </div>

      <div className="gallery-card-body">
        <button
          className="gallery-card-link"
          type="button"
          onClick={(event) => {
            imageOpenerRef.current = event.currentTarget;
            setSelectedImageIndex(index);
          }}
        >
          Abrir / ampliar
        </button>
      </div>
    </article>
  );

  return (
    <div className="gallery-page">
      <Header />

      <main id="main-content" className="gallery-shell" tabIndex={-1}>
        <div className="gallery-header">
          <div className="gallery-heading">
            <span className="gallery-kicker">GALERIA</span>
            <h1>Imagens da cultura local</h1>
          </div>

        </div>

        <p className="gallery-intro">
          Selecione um filtro para encontrar imagens de cada tradição local.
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

        {activeFamilies ? (
          <div className="gallery-family-sections">
            {activeFamilies.slice(safePage - 1, safePage).map((family) => (
              <section
                className="gallery-family-section"
                key={family.id}
                aria-labelledby={`gallery-family-${family.id}`}
              >
                <h2
                  className="gallery-family-heading"
                  id={`gallery-family-${family.id}`}
                >
                  {family.title}
                </h2>
                <div className="gallery-grid">
                  {filteredEntries.map((entry, index) => ({ entry, index }))
                    .filter(({ entry }) => entry.familyId === family.id)
                    .map(({ entry, index }, familyIndex) =>
                      renderGalleryCard(
                        entry,
                        index,
                        familyIndex < 3,
                        familyIndex === 0,
                      ),
                    )}
                </div>
              </section>
            ))}
          </div>
        ) : (
          <div className="gallery-grid">
            {visibleEntries.map((entry, index) =>
              renderGalleryCard(
                entry,
                (safePage - 1) * itemsPerPage + index,
                index < 3,
                index === 0,
              ),
            )}
          </div>
        )}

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
          src: entry.viewerImage ?? entry.image,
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
