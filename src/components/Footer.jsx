export default function Footer({ onReplayIntro }) {
  return (
    <footer className="site-footer">
      <div className="footer__brand">
        <img
          src="/images/logo-vila-serena.png"
          alt="Pousada Vila Serena — Tradição, Conforto e Hospitalidade"
          className="footer__logo"
        />
        <span className="brand__sub">Costa Verde · Paraty, RJ</span>
      </div>
      <div className="footer__links">
        <a href="#inicio">Início</a>
        <a href="#essencia">A Pousada</a>
        <a href="#acomodacoes">Acomodações</a>
        <a href="#gastronomia">Gastronomia</a>
        <a href="#galeria">Galeria</a>
        <a href="#reservar">Reservar</a>
        {onReplayIntro && (
          <button type="button" className="footer__replay" onClick={onReplayIntro}>
            Rever abertura
          </button>
        )}
        <a
          href="https://wa.me/5531983047290"
          target="_blank"
          rel="noopener noreferrer"
        >
          Suporte: (31) 98304-7290
        </a>
      </div>
      <div className="footer__bottom">
        <p className="footer__copy">© 2026 Pousada Vila Serena. Todos os direitos reservados.</p>
        <a
          href="https://wa.me/5531983047290"
          target="_blank"
          rel="noopener noreferrer"
          className="footer__madeby"
          aria-label="Feito por FredTech Solutions - Suporte (31) 98304-7290"
        >
          <span>Feito por</span>
          <img
            src="/images/fredtech-logo.png"
            alt="FredTech Solutions"
            className="footer__madeby-logo"
          />
        </a>
      </div>
    </footer>
  );
}
