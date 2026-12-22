import { useEffect, useState } from "react";
import { galleryItems } from "../data/pousadaData";

export default function GallerySection() {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const isOpen = selectedIndex !== null;

  const closeLightbox = () => setSelectedIndex(null);
  const goPrev = () =>
    setSelectedIndex((prev) => (prev - 1 + galleryItems.length) % galleryItems.length);
  const goNext = () => setSelectedIndex((prev) => (prev + 1) % galleryItems.length);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const currentItem = isOpen ? galleryItems[selectedIndex] : null;

  return (
    <section className="gallery-section" id="galeria">
      <div className="gallery-header reveal">
        <div>
          <p className="eyebrow">Galeria</p>
          <h2 className="section-title">Momentos da Vila Serena</h2>
        </div>
        <p className="gallery-hint">Clique em qualquer imagem para ampliar</p>
      </div>

      <div className="gallery-grid reveal">
        {galleryItems.map((item, index) => (
          <button
            key={item.src}
            type="button"
            className={`gallery-card ${item.modifier}`.trim()}
            aria-label={`Ampliar foto: ${item.caption}`}
            onClick={() => setSelectedIndex(index)}
          >
            <img src={item.src} alt={item.alt} />
            <span className="gallery-card__cap">{item.caption}</span>
          </button>
        ))}
      </div>

      <div
        className={`lightbox${isOpen ? " is-open" : ""}`}
        aria-hidden={!isOpen}
        role="dialog"
        aria-modal="true"
        aria-label="Visualização da imagem"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeLightbox();
        }}
      >
        <button
          type="button"
          className="lightbox__close"
          aria-label="Fechar galeria"
          onClick={closeLightbox}
        >
          &times;
        </button>
        <button
          type="button"
          className="lightbox__nav lightbox__nav--prev"
          aria-label="Foto anterior"
          onClick={goPrev}
        >
          &#8592;
        </button>
        {currentItem && (
          <figure className="lightbox__figure">
            <img src={currentItem.src} alt={currentItem.alt} />
            <figcaption>{currentItem.caption}</figcaption>
          </figure>
        )}
        <button
          type="button"
          className="lightbox__nav lightbox__nav--next"
          aria-label="Próxima foto"
          onClick={goNext}
        >
          &#8594;
        </button>
      </div>
    </section>
  );
}
