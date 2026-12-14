import { Link } from "react-router-dom";
import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import "./Juridico.css";

export default function TermosPage() {
  return (
    <div className="legal-page">
      <Header />

      <main id="main-content" className="legal-shell" tabIndex={-1}>
        <article className="legal-document">
          <header className="legal-header">
            <span className="legal-eyebrow">INFORMAÇÕES LEGAIS</span>
            <h1>Termos de Uso</h1>
            <p className="legal-updated">Última atualização: 14 de dezembro de 2026</p>
          </header>

          <div className="legal-content">
            <section>
              <h2>1. Aceitação e finalidade do portal</h2>
              <p>
                Estes Termos de Uso regulam o acesso ao portal O Patrimônio, projeto
                cultural e acadêmico destinado à divulgação, preservação e
                valorização das manifestações culturais, tradições, histórias e
                memórias de Limoeiro do Norte – CE. A consulta é gratuita e não
                exige cadastro. Ao utilizar o portal, o visitante deverá observar
                as condições aqui estabelecidas.
              </p>
            </section>

            <section>
              <h2>2. Condições de utilização</h2>
              <p>
                Os conteúdos podem ser consultados e compartilhados para fins
                pessoais, educacionais e culturais, respeitados os direitos dos
                respectivos titulares, a autoria, a integridade das informações e
                as autorizações aplicáveis. A disponibilização pública não implica
                licença irrestrita de reprodução.
              </p>
              <p>
                É vedado utilizar o portal para atividades ilícitas, comprometer
                sua segurança ou funcionamento, copiar o sistema para exploração
                comercial não autorizada ou atribuir falsamente a autoria dos
                materiais a terceiros.
              </p>
            </section>

            <section>
              <h2>3. Propriedade intelectual e direitos de imagem</h2>
              <p>
                Os textos, fotografias, marcas, logotipos, registros históricos e
                demais materiais disponibilizados permanecem sob os direitos dos
                respectivos titulares. A utilização deve respeitar os créditos,
                as fontes, os direitos autorais e de imagem e as limitações legais
                aplicáveis.
              </p>
              <p>
                Pedidos de revisão, correção ou retirada de materiais que possam
                violar direitos poderão ser encaminhados ao responsável pelo
                portal, com indicação do conteúdo e do motivo da solicitação.
              </p>
            </section>

            <section>
              <h2>4. Informações culturais e históricas</h2>
              <p>
                Os registros possuem natureza informativa, educativa e cultural.
                As informações poderão ser atualizadas, corrigidas ou
                complementadas à medida que novas fontes ou contribuições sejam
                verificadas, visando à preservação responsável da memória local.
              </p>
            </section>

            <section>
              <h2>5. Disponibilidade e responsabilidade</h2>
              <p>
                A gestão do portal busca manter o serviço disponível e os conteúdos
                atualizados, sem garantir funcionamento ininterrupto ou ausência de
                erros. Poderão ocorrer indisponibilidades temporárias por manutenção
                ou falhas técnicas. Esta disposição não afasta responsabilidades
                previstas na legislação aplicável.
              </p>
            </section>

            <section>
              <h2>6. Serviços e links externos</h2>
              <p>
                O portal poderá disponibilizar links para serviços de terceiros,
                sujeitos às condições de uso e políticas de privacidade próprias.
                A gestão do portal não controla esses ambientes, sem prejuízo de
                suas responsabilidades legais.
              </p>
            </section>

            <section>
              <h2>7. Privacidade e alterações</h2>
              <p>
                O tratamento de dados pessoais é descrito na{" "}
                <Link to="/politica-de-privacidade">
                  Política de Privacidade
                </Link>{" "}
                do portal.
              </p>
              <p>
                Estes Termos poderão ser atualizados em razão de alterações nas
                funcionalidades, na gestão ou na legislação aplicável. A versão
                vigente deverá permanecer disponível com a respectiva data de
                revisão.
              </p>
            </section>

            <section>
              <h2>8. Legislação e contato</h2>
              <p>
                Estes Termos são regidos pela legislação brasileira. Dúvidas,
                solicitações e comunicações relacionadas ao portal poderão ser
                encaminhadas a Giliard Moura, responsável pelo projeto, pelo
                e-mail{" "}
                <a href="mailto:opatrimonio71@gmail.com">
                  opatrimonio71@gmail.com
                </a>
                .
              </p>
            </section>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
}
