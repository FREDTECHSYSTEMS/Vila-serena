import { useEffect, useState } from "react";
import Header from "./components/Header";
import HeroSplit from "./components/HeroSplit";
import SuitesSplit from "./components/SuitesSplit";
import GallerySection from "./components/GallerySection";
import ReserveSplit from "./components/ReserveSplit";
import Footer from "./components/Footer";
import IntroVideo from "./components/IntroVideo";
import { essenceStats, experiencesList, menuSchedule } from "./data/pousadaData";

export default function App() {
  const [selectedSuite, setSelectedSuite] = useState("master");
  const [showIntro, setShowIntro] = useState(true);

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.14 }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <IntroVideo isOpen={showIntro} onFinish={() => setShowIntro(false)} />

      <Header />

      <main>
        <HeroSplit />

        {/* Essência Split-Screen */}
        <section className="split split--story" id="essencia">
          <div className="split__media">
            <img
              src="/images/bangalo-jardim.jpg"
              alt="Bangalô de jardim com banheira de pedra e vegetação tropical exuberante"
              className="cover-img"
            />
          </div>

          <div className="split__panel split__panel--linen reveal">
            <div className="panel-inner">
              <p className="eyebrow">Nossa Essência</p>
              <h2 className="section-title">
                Arquitetura leve, silêncio e natureza em estado puro
              </h2>
              <p className="body-copy">
                Cada ambiente da Vila Serena foi pensado para apagar a fronteira entre o
                interior e a paisagem. Madeira de manejo sustentável, linho cru, pedra
                natural e luz filtrada pelas palmeiras criam uma atmosfera de calma genuína.
              </p>
              <p className="body-copy">
                Aqui não há pressa nem excessos — apenas o som das folhas ao vento, o calor
                do sol da manhã e o cuidado discreto de uma hospitalidade feita à mão.
              </p>

              <div className="stats-row">
                {essenceStats.map((stat) => (
                  <div className="stat" key={stat.label}>
                    <span className="stat__num">{stat.num}</span>
                    <span className="stat__label">{stat.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        <SuitesSplit onSelectReserveSuite={setSelectedSuite} />

        {/* Gastronomia Split-Screen */}
        <section className="split split--story" id="gastronomia">
          <div className="split__media">
            <img
              src="/images/cafe-manha.jpg"
              alt="Café da manhã artesanal da pousada com frutas tropicais, pão de queijo e café coado"
              className="cover-img"
            />
          </div>

          <div className="split__panel split__panel--forest reveal">
            <div className="panel-inner">
              <p className="eyebrow eyebrow--light">Café &amp; Sabores</p>
              <h2 className="section-title section-title--light">
                Manhãs lentas com sabor da terra
              </h2>
              <p className="body-copy body-copy--light">
                Nosso café da manhã é servido sem pressa na varanda principal ou diretamente
                na sua suíte. Ingredientes colhidos no quintal, queijos de pequenos
                produtores da serra, pães de fermentação natural e café especial coado na
                hora.
              </p>

              <div className="menu-schedule">
                {menuSchedule.map((item) => (
                  <div className="menu-item" key={item.title}>
                    <span className="menu-item__time">{item.time}</span>
                    <div>
                      <h4>{item.title}</h4>
                      <p>{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Experiências Split-Screen */}
        <section className="split split--story" id="experiencias">
          <div className="split__panel split__panel--linen reveal">
            <div className="panel-inner">
              <p className="eyebrow">Experiências</p>
              <h2 className="section-title">
                Entre trilhas, mar calmo e fins de tarde dourados
              </h2>
              <p className="body-copy">
                Curamos vivências leves para quem deseja explorar a Costa Verde no próprio
                ritmo — da quietude de uma rede ao entardecer a passeios privativos pela
                baía.
              </p>

              <ol className="exp-list">
                {experiencesList.map((exp) => (
                  <li key={exp.num}>
                    <span className="exp-num">{exp.num}</span>
                    <div>
                      <h4>{exp.title}</h4>
                      <p>{exp.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="split__media">
            <img
              src="/images/por-do-sol.jpg"
              alt="Rede entre coqueiros e caiaques na beira do mar ao pôr do sol dourado"
              className="cover-img"
            />
          </div>
        </section>

        <GallerySection />

        <ReserveSplit
          selectedSuite={selectedSuite}
          onSuiteChange={setSelectedSuite}
        />
      </main>

      <Footer onReplayIntro={() => setShowIntro(true)} />
    </>
  );
}
