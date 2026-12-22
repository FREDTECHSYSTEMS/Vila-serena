import { useEffect, useState } from "react";
import { heroSlides } from "../data/pousadaData";

export default function HeroSplit() {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % heroSlides.length);
    }, 6500);
    return () => clearInterval(timer);
  }, [currentSlide]);

  const goPrev = () =>
    setCurrentSlide((prev) => (prev - 1 + heroSlides.length) % heroSlides.length);

  const goNext = () =>
    setCurrentSlide((prev) => (prev + 1) % heroSlides.length);

  return (
    <section className="split split--hero" id="inicio">
      <div className="split__panel split__panel--hero-text">
        <div className="hero__inner">
          <p className="eyebrow">Costa Verde · Paraty, RJ</p>
          <h1 className="hero__title">
            Onde o tempo desacelera e a brisa encontra a <em>serra</em>
          </h1>
          <p className="hero__lead">
            Doze refúgios cercados pela Mata Atlântica, com vista aberta para o mar calmo,
            arquitetura em materiais naturais e manhãs perfumadas por café fresco.
          </p>
          <div className="hero__actions">
            <a href="#reservar" className="btn btn--primary">
              Reservar estadia
            </a>
            <a href="#acomodacoes" className="btn btn--ghost">
              Explorar acomodações
            </a>
          </div>
        </div>

        <div className="hero__footer">
          <div className="hero-dots" role="tablist" aria-label="Slides em destaque">
            {heroSlides.map((slide, index) => (
              <button
                key={slide.src}
                type="button"
                className={`hero-dot${index === currentSlide ? " is-active" : ""}`}
                aria-label={`Slide ${index + 1}: ${slide.caption}`}
                onClick={() => setCurrentSlide(index)}
              />
            ))}
          </div>
          <p className="hero__caption">{heroSlides[currentSlide].caption}</p>
        </div>
      </div>

      <div className="split__media split__media--hero">
        <div className="hero-slides">
          {heroSlides.map((slide, index) => (
            <img
              key={slide.src}
              src={slide.src}
              alt={slide.alt}
              className={`hero-slide${index === currentSlide ? " is-active" : ""}`}
            />
          ))}
        </div>
        <div className="hero-controls" aria-label="Controles de imagem">
          <button
            type="button"
            className="circle-btn"
            aria-label="Imagem anterior"
            onClick={goPrev}
          >
            &#8592;
          </button>
          <span className="hero-counter">
            0{currentSlide + 1} / 0{heroSlides.length}
          </span>
          <button
            type="button"
            className="circle-btn"
            aria-label="Próxima imagem"
            onClick={goNext}
          >
            &#8594;
          </button>
        </div>
      </div>
    </section>
  );
}
