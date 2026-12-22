import { useState } from "react";
import { formatBRL, suiteKeys, suitesData } from "../data/pousadaData";

export default function SuitesSplit({ onSelectReserveSuite }) {
  const [activeKey, setActiveKey] = useState("master");
  const activeSuite = suitesData[activeKey];

  return (
    <section className="split split--suites" id="acomodacoes">
      <div className="split__panel split__panel--sand reveal">
        <div className="panel-inner">
          <p className="eyebrow">Acomodações</p>
          <h2 className="section-title">Refúgios desenhados para descansar</h2>

          <div className="suite-tabs" role="tablist" aria-label="Escolha uma acomodação">
            {suiteKeys.map((key) => {
              const suite = suitesData[key];
              const isActive = key === activeKey;
              return (
                <button
                  key={key}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`suite-tab${isActive ? " is-active" : ""}`}
                  onClick={() => setActiveKey(key)}
                >
                  {suite.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="suite-info" key={activeKey}>
            <div className="suite-meta">
              <span className="suite-price">
                {formatBRL(activeSuite.price)} <small>/ noite</small>
              </span>
              <span className="suite-spec">{activeSuite.spec}</span>
            </div>
            <h3 className="suite-name">{activeSuite.name}</h3>
            <p className="body-copy">{activeSuite.desc}</p>
            <ul className="amenity-list">
              {activeSuite.amenities.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            <a
              href="#reservar"
              className="btn btn--primary"
              onClick={() => onSelectReserveSuite(activeKey)}
            >
              Reservar esta suíte
            </a>
          </div>
        </div>
      </div>

      <div className="split__media split__media--suites">
        {suiteKeys.map((key) => {
          const suite = suitesData[key];
          return (
            <img
              key={key}
              src={suite.image}
              alt={suite.imageAlt}
              className={`suite-img${key === activeKey ? " is-active" : ""}`}
            />
          );
        })}
      </div>
    </section>
  );
}
