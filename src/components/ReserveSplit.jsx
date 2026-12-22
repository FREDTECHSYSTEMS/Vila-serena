import { useMemo, useState } from "react";
import { formatBRL, suiteKeys, suitesData } from "../data/pousadaData";

function toISODate(date) {
  return date.toISOString().split("T")[0];
}

function getDefaultDates() {
  const start = new Date();
  start.setDate(start.getDate() + 14);
  const end = new Date(start);
  end.setDate(end.getDate() + 3);
  return { checkIn: toISODate(start), checkOut: toISODate(end) };
}

export default function ReserveSplit({ selectedSuite, onSuiteChange }) {
  const defaults = useMemo(() => getDefaultDates(), []);
  const minToday = useMemo(() => toISODate(new Date()), []);

  const [guestName, setGuestName] = useState("");
  const [guestEmail, setGuestEmail] = useState("");
  const [guestsCount, setGuestsCount] = useState("2");
  const [checkIn, setCheckIn] = useState(defaults.checkIn);
  const [checkOut, setCheckOut] = useState(defaults.checkOut);
  const [feedback, setFeedback] = useState({ text: "", isError: false });

  const suite = suitesData[selectedSuite] || suitesData.master;

  const nights = useMemo(() => {
    if (!checkIn || !checkOut) return 0;
    const diff = (new Date(checkOut) - new Date(checkIn)) / (1000 * 60 * 60 * 24);
    return Math.round(diff);
  }, [checkIn, checkOut]);

  const totalPrice = nights > 0 ? nights * suite.price : 0;

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!guestName.trim() || !guestEmail.trim()) {
      setFeedback({ text: "Por favor, preencha seu nome e e-mail.", isError: true });
      return;
    }

    if (nights <= 0) {
      setFeedback({
        text: "A data de check-out deve ser posterior ao check-in.",
        isError: true,
      });
      return;
    }

    setFeedback({
      text: `Solicitação registrada! Obrigado, ${guestName.trim()}. Enviamos uma simulação para ${guestEmail.trim()} (${suite.name}, ${nights} ${nights === 1 ? "noite" : "noites"}).`,
      isError: false,
    });
    setGuestName("");
    setGuestEmail("");
    setGuestsCount("2");
    setCheckIn(defaults.checkIn);
    setCheckOut(defaults.checkOut);
  };

  return (
    <section className="split split--reserve" id="reservar">
      <div className="split__media split__media--overlay">
        <img
          src="/images/chale-serra.jpg"
          alt="Interior acolhedor do Chalé da Serra com janela para a vegetação"
          className="cover-img"
        />
        <div className="contact-overlay">
          <p className="eyebrow eyebrow--light">Contato Direto</p>
          <h3 className="contact-overlay__title">Esperamos por você na Costa Verde</h3>
          <div className="contact-details">
            <p>
              <strong>Endereço:</strong> Estrada da Praia Serena, km 4 · Paraty, RJ
            </p>
            <p>
              <strong>WhatsApp / Suporte:</strong>{" "}
              <a
                href="https://wa.me/5531983047290"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-link"
              >
                (31) 98304-7290
              </a>
            </p>
            <p>
              <strong>E-mail:</strong> reservas@vilaserena.com.br
            </p>
            <p>
              <strong>Check-in / Check-out:</strong> 14h00 · 12h00
            </p>
          </div>
        </div>
      </div>

      <div className="split__panel split__panel--linen reveal">
        <div className="panel-inner">
          <p className="eyebrow">Solicitar Reserva</p>
          <h2 className="section-title">Planeje sua próxima pausa</h2>
          <p className="body-copy">
            Simule o valor estimado da sua estadia e envie uma solicitação. Nossa equipe
            retorna com a confirmação de disponibilidade em poucas horas.
          </p>

          <form className="reserve-form" onSubmit={handleSubmit} noValidate>
            <div className="form-row">
              <div className="field">
                <label htmlFor="guestName">Nome completo</label>
                <input
                  id="guestName"
                  type="text"
                  placeholder="Seu nome"
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="guestEmail">E-mail</label>
                <input
                  id="guestEmail"
                  type="email"
                  placeholder="voce@exemplo.com"
                  value={guestEmail}
                  onChange={(e) => setGuestEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="suiteSelect">Acomodação</label>
                <select
                  id="suiteSelect"
                  value={selectedSuite}
                  onChange={(e) => onSuiteChange(e.target.value)}
                >
                  {suiteKeys.map((key) => {
                    const s = suitesData[key];
                    return (
                      <option key={key} value={key}>
                        {s.name} — {formatBRL(s.price)}/noite
                      </option>
                    );
                  })}
                </select>
              </div>
              <div className="field">
                <label htmlFor="guestsCount">Hóspedes</label>
                <select
                  id="guestsCount"
                  value={guestsCount}
                  onChange={(e) => setGuestsCount(e.target.value)}
                >
                  <option value="1">1 hóspede</option>
                  <option value="2">2 hóspedes</option>
                  <option value="3">3 hóspedes</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="checkIn">Check-in</label>
                <input
                  id="checkIn"
                  type="date"
                  min={minToday}
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  required
                />
              </div>
              <div className="field">
                <label htmlFor="checkOut">Check-out</label>
                <input
                  id="checkOut"
                  type="date"
                  min={checkIn || minToday}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="estimate-box">
              <div>
                <span className="estimate-label">
                  {nights > 0
                    ? `${nights} ${nights === 1 ? "noite" : "noites"} · ${suite.name}`
                    : "Escolha uma data de check-out posterior"}
                </span>
                <span className="estimate-sub">Café da manhã artesanal incluso</span>
              </div>
              <strong className="estimate-total">
                {nights > 0 ? formatBRL(totalPrice) : "—"}
              </strong>
            </div>

            <button type="submit" className="btn btn--primary btn--full">
              Enviar solicitação de reserva
            </button>
            <p
              className={`form-feedback${feedback.isError ? " is-error" : ""}`}
              role="status"
              aria-live="polite"
            >
              {feedback.text}
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}
