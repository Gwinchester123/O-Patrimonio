import { Link } from "react-router-dom";
import "./Footer.css";

export default function Footer() {
  return (
    <footer className="footer" id="acervo">
      <div className="footer-intro">
        <strong>O Patrimônio</strong>

        <p>
          Cultura e memória de Limoeiro do Norte reunidas em um portal feito
          para conhecer, preservar e compartilhar.
        </p>
      </div>

      <div className="footer-navigation">
        <span className="footer-title">MENU</span>
        <nav aria-label="Navegação do rodapé">
          <Link to="/">Início</Link>
          <Link to="/#manifestacoes">Manifestações</Link>
          <Link to="/galeria">Galeria</Link>
          <Link to="/acervo">Acervo</Link>
          <Link to="/sobre">Sobre</Link>
        </nav>
      </div>

      <div className="footer-contact">
        <span className="footer-title">CONTATO</span>

        <p>
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=opatrimonio71@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            opatrimonio71@gmail.com
          </a>
        </p>
      </div>

      <div className="footer-bottom">
        <span>© O Patrimônio · projeto de portal cultural</span>

        <div className="footer-meta">
          <div className="footer-links">
            <Link to="/termos-de-uso">Termos de Uso</Link>
            <Link to="/politica-de-privacidade">Política de Privacidade</Link>
          </div>
          <span className="footer-location">Limoeiro do Norte · Ceará</span>
        </div>
      </div>
    </footer>
  );
}
