import Header from "../../components/Header/Header";
import Footer from "../../components/Footer/Footer";
import "./Juridico.css";

export default function PrivacidadePage() {
  return (
    <div className="legal-page">
      <Header />

      <main id="main-content" className="legal-shell" tabIndex={-1}>
        <article className="legal-document">
          <header className="legal-header">
            <span className="legal-eyebrow">INFORMAÇÕES LEGAIS</span>
            <h1>Política de Privacidade</h1>
            <p className="legal-updated">Última atualização: 14 de dezembro de 2026</p>
          </header>

          <div className="legal-content">
            <section>
              <h2>1. Identificação e finalidade</h2>
              <p>
                Esta Política de Privacidade descreve o tratamento de dados
                pessoais relacionado ao portal O Patrimônio, projeto cultural e
                acadêmico voltado à preservação e divulgação da memória de
                Limoeiro do Norte – CE, sob responsabilidade de Giliard Moura. O
                tratamento observará a Lei nº 13.709/2018 (Lei Geral de Proteção
                de Dados Pessoais – LGPD) e demais normas aplicáveis.
              </p>
            </section>

            <section>
              <h2>2. Informações tratadas</h2>
              <p>
                A navegação pública não exige cadastro e, na versão informada, o
                portal não dispõe de formulário próprio para coleta de dados
                pessoais. O visitante não precisa informar nome, e-mail ou outros
                dados cadastrais para consultar os conteúdos.
              </p>
              <p>
                A infraestrutura de hospedagem poderá processar registros técnicos,
                como endereço IP, navegador, páginas solicitadas e horários de
                acesso, necessários à operação e à segurança do serviço.
                Informações encaminhadas voluntariamente por e-mail poderão ser
                tratadas para atendimento da solicitação e continuidade do contato.
              </p>
            </section>

            <section>
              <h2>3. Finalidades e fundamentos do tratamento</h2>
              <p>
                Os dados eventualmente tratados destinam-se à disponibilização e
                proteção do portal, à identificação de falhas e ao atendimento de
                solicitações. As bases legais serão determinadas conforme cada
                operação, podendo incluir o legítimo interesse, respeitados os
                direitos dos titulares, e o cumprimento de obrigações legais
                efetivamente aplicáveis.
              </p>
            </section>

            <section>
              <h2>4. Conteúdo cultural e direitos de imagem</h2>
              <p>
                Os registros históricos e culturais poderão conter informações ou
                imagens de pessoas identificáveis. Quando constituírem dados
                pessoais sujeitos à LGPD, sua divulgação deverá observar a
                finalidade cultural, a base legal aplicável e os direitos dos
                titulares. Solicitações de esclarecimento, correção ou retirada de
                conteúdo serão analisadas pelo responsável, considerando os
                direitos envolvidos e a legislação aplicável.
              </p>
            </section>

            <section>
              <h2>5. Cookies e tecnologias semelhantes</h2>
              <p>
                Na versão informada, o portal não utiliza cookies próprios ou
                ferramentas de rastreamento para publicidade ou análise de
                comportamento. Eventuais alterações nessas práticas deverão ser
                refletidas nesta Política.
              </p>
            </section>

            <section>
              <h2>6. Compartilhamento de informações</h2>
              <p>
                Os dados pessoais não são comercializados. O compartilhamento
                poderá ocorrer quando necessário à prestação de serviços de
                hospedagem e infraestrutura, ou ao cumprimento de obrigação legal
                ou determinação de autoridade competente. Os serviços externos
                acessados por links possuem políticas próprias.
              </p>
            </section>

            <section>
              <h2>7. Segurança e retenção</h2>
              <p>
                A gestão busca adotar medidas técnicas e administrativas adequadas
                à proteção dos dados pessoais. Os dados de contato serão mantidos
                pelo período necessário ao atendimento da solicitação e ao
                cumprimento de obrigações aplicáveis. Registros técnicos poderão
                observar os prazos da infraestrutura utilizada e os requisitos
                legais pertinentes. Encerrada a finalidade, os dados deverão ser
                eliminados ou anonimizados, ressalvadas as hipóteses legais de
                conservação.
              </p>
            </section>

            <section>
              <h2>8. Direitos dos titulares</h2>
              <p>
                Nos termos da LGPD, os titulares poderão solicitar, conforme
                aplicável, confirmação de tratamento, acesso, correção,
                anonimização, bloqueio ou eliminação de dados, informações sobre
                compartilhamento, portabilidade, revogação do consentimento e
                oposição ao tratamento nas hipóteses legais. Também poderão
                apresentar petição à Autoridade Nacional de Proteção de Dados. As
                solicitações serão atendidas gratuitamente, observados os
                requisitos legais e a confirmação de identidade quando necessária.
              </p>
            </section>

            <section>
              <h2>9. Atualizações e contato</h2>
              <p>
                Esta Política poderá ser atualizada em razão de mudanças nas
                funcionalidades, nos serviços utilizados ou na legislação. A
                versão vigente deverá apresentar a data de revisão. Para dúvidas ou
                exercício dos direitos relativos à privacidade, entre em contato
                com Giliard Moura pelo e-mail{" "}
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
