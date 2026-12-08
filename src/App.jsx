import { useEffect, useState } from "react";
import {
  EMPRESA, ORCAMENTO_URL, SERVICOS, CARRETINHAS, CARRETINHA_INCLUI, PASSOS, FAQ,
  enderecoCompleto, linkMaps, linkTelefone, linkWhatsApp, mapsBusca,
} from "./config.js";
import { ICONS, UI, WhatsAppIcon } from "./icons.jsx";
import { useReveal, useSecaoAtiva, useRolou } from "./hooks.js";
import Faiscas from "./components/Faiscas.jsx";

const MENU = [
  ["inicio", "Início"],
  ["servicos", "Serviços"],
  ["carretinhas", "Carretinhas"],
  ["como-funciona", "Orçamento"],
  ["duvidas", "Dúvidas"],
  ["contato", "Contato"],
];
const IDS = MENU.map(([id]) => id);
const novaAba = { target: "_blank", rel: "noopener noreferrer" };

export default function App() {
  useReveal();
  return (
    <>
      <Topo />
      <main>
        <Hero />
        <Pilares />
        <Servicos />
        <Carretinhas />
        <ComoFunciona />
        <Duvidas />
        <Contato />
      </main>
      <Rodape />
      <Flutuantes />
    </>
  );
}

/* ---------------- Topo ---------------- */
function Topo() {
  const ativa = useSecaoAtiva(IDS);
  const rolou = useRolou();
  const [aberto, setAberto] = useState(false);

  useEffect(() => {
    document.body.style.overflow = aberto ? "hidden" : "";
  }, [aberto]);

  return (
    <header className={`topo${rolou ? " topo--rolou" : ""}`}>
      <div className="container topo__in">
        <a href="#inicio" className="marca" aria-label="RB Reboques & Soldas, início">
          <img src="./assets/logo-branca.png" alt="RB Reboques & Soldas" />
        </a>
        <nav className={`nav${aberto ? " nav--aberto" : ""}`} aria-label="Principal">
          {MENU.map(([id, nome]) => (
            <a key={id} href={`#${id}`} className={ativa === id ? "ativo" : ""} onClick={() => setAberto(false)}>{nome}</a>
          ))}
          <a href={ORCAMENTO_URL} {...novaAba} className="btn btn--primario nav__cta" onClick={() => setAberto(false)}>
            {UI.pdf} Orçamento em PDF
          </a>
        </nav>
        <button className="menu-btn" aria-label={aberto ? "Fechar menu" : "Abrir menu"} aria-expanded={aberto} onClick={() => setAberto(!aberto)}>
          {aberto ? UI.close : UI.menu}
        </button>
      </div>
    </header>
  );
}

/* ---------------- Hero ---------------- */
function Hero() {
  return (
    <section id="inicio" className="hero">
      <Faiscas />
      <div className="hero__grade" aria-hidden="true" />
      <div className="container hero__in">
        <p className="sobretitulo" data-reveal>Engates · Carretinhas · Solda · Blumenau - SC</p>
        <h1 data-reveal>
          Precisão em cada <span className="destaque">solda</span>,<br />
          segurança em cada <span className="destaque">quilômetro</span>.
        </h1>
        <p className="hero__lead" data-reveal>
          Engates, fabricação de carretinhas, peças e acessórios, manutenção e serviços de solda com material de primeira e acabamento profissional.
        </p>
      </div>
      <a href="#servicos" className="hero__rolar" aria-label="Ver serviços"><span /></a>
    </section>
  );
}

/* ---------------- Pilares ---------------- */
function Pilares() {
  const itens = [
    [UI.spark, "Qualidade", "Material de primeira e solda com acabamento profissional."],
    [UI.shield, "Segurança", "Engates e carretinhas feitos para rodar firmes e regulares."],
    [UI.clock, "Agilidade", "Orçamento online na hora, em PDF, sem compromisso."],
  ];
  return (
    <section className="pilares">
      <div className="container pilares__grade">
        {itens.map(([ic, t, d], i) => (
          <div className="pilar" key={t} data-reveal style={{ "--d": `${i * 90}ms` }}>
            <span className="pilar__ic">{ic}</span>
            <div><h3>{t}</h3><p>{d}</p></div>
          </div>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Serviços ---------------- */
function Servicos() {
  const [aberto, setAberto] = useState(null);
  const s = SERVICOS.find((x) => x.id === aberto);

  return (
    <section id="servicos" className="secao">
      <div className="container">
        <Cabecalho sobre="O que fazemos" titulo="Serviços completos para quem reboca" texto="Do engate à carretinha pronta, passando por peças, manutenção e solda. Toque em um serviço para ver os detalhes." />
        <div className="servicos">
          {SERVICOS.map((x, i) => (
            <button key={x.id} className="servico" data-reveal style={{ "--d": `${i * 70}ms` }} onClick={() => setAberto(x.id)}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect();
                e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
                e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
              }}>
              <span className="servico__ic">{ICONS[x.icon]}</span>
              <h3>{x.titulo}</h3>
              <p>{x.resumo}</p>
              <span className="servico__mais">Ver detalhes {UI.arrow}</span>
            </button>
          ))}
          <a href={ORCAMENTO_URL} {...novaAba} className="servico servico--cta" data-reveal style={{ "--d": "350ms" }}>
            <span className="servico__ic">{UI.pdf}</span>
            <h3>Monte seu orçamento</h3>
            <p>Escolha os itens e receba o orçamento em PDF na hora.</p>
            <span className="servico__mais">Abrir orçamento online {UI.arrow}</span>
          </a>
        </div>
      </div>
      {s && <ModalServico s={s} fechar={() => setAberto(null)} />}
    </section>
  );
}

function ModalServico({ s, fechar }) {
  useEffect(() => {
    const esc = (e) => e.key === "Escape" && fechar();
    document.addEventListener("keydown", esc);
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [fechar]);

  return (
    <div className="modal" role="dialog" aria-modal="true" aria-labelledby="modal-titulo" onClick={fechar}>
      <div className="modal__caixa" onClick={(e) => e.stopPropagation()}>
        <button className="modal__fechar" onClick={fechar} aria-label="Fechar" autoFocus>{UI.close}</button>
        <span className="servico__ic">{ICONS[s.icon]}</span>
        <h3 id="modal-titulo">{s.titulo}</h3>
        <p className="modal__resumo">{s.resumo}</p>
        <ul className="lista-itens">
          {s.itens.map(([n, d]) => (
            <li key={n}><span className="check">{ICONS.check}</span><div><strong>{n}</strong><small>{d}</small></div></li>
          ))}
        </ul>
        <div className="modal__acoes">
          <a href={ORCAMENTO_URL} {...novaAba} className="btn btn--primario">{UI.pdf} Fazer orçamento</a>
          <a href={linkWhatsApp(`Olá! Vim pelo site e gostaria de informações sobre ${s.titulo.toLowerCase()}.`)} {...novaAba} className="btn btn--whats"><WhatsAppIcon /> WhatsApp</a>
        </div>
      </div>
    </div>
  );
}

/* ---------------- Carretinhas ---------------- */
const fmt = (n) => n.toFixed(2).replace(".", ",");

function Carretinhas() {
  const [sel, setSel] = useState("200x120");
  const c = CARRETINHAS.find((x) => x.id === sel);
  const ESC = 78 / 3.0; // 3,00 m = 78% da planta (os outros 22% são o cabeçalho do engate)
  const largura = c.c * ESC;
  // A planta tem proporção 2,4 : 1, então a altura da caixa em % = 26 × 2,4 × largura (m)
  const altura = 62.4 * c.l;

  return (
    <section id="carretinhas" className="secao secao--alt">
      <div className="container">
        <Cabecalho sobre="Fabricação própria" titulo="A carretinha do seu tamanho" texto="Escolha uma medida e veja a proporção da carretinha. Todas saem com elétrica em LED, pneus aro 13, feixe de molas e a documentação para o emplacamento." />

        <div className="carretas" data-reveal>
          <div className="medidas" role="tablist" aria-label="Medidas de carretinha">
            {CARRETINHAS.map((x) => (
              <button key={x.id} role="tab" aria-selected={sel === x.id} className={`medida${sel === x.id ? " ativa" : ""}`} onClick={() => setSel(x.id)}>
                <strong>{fmt(x.c)} × {fmt(x.l)} m</strong>
                <span>{x.nome}{x.destaque && <em>Mais procurada</em>}</span>
              </button>
            ))}
          </div>

          <div className="planta-card">
            <div className="planta">
              <div className="planta__area" style={{ "--w": `${largura}%`, "--h": `${altura}%` }}>
                <div className="planta__cabo" />
                <div className="planta__caixa">
                  <span className="planta__roda planta__roda--a" />
                  <span className="planta__roda planta__roda--b" />
                  <span className="planta__luz planta__luz--a" />
                  <span className="planta__luz planta__luz--b" />
                  <span className="cota cota--c">{fmt(c.c)} m</span>
                  <span className="cota cota--l">{fmt(c.l)} m</span>
                </div>
              </div>
            </div>
            <div className="planta__info" key={c.id}>
              <div>
                <p className="planta__nome">Carretinha {c.nome}{c.reforcada && <span className="selo">Estrutura reforçada</span>}</p>
                <h3>{fmt(c.c)} × {fmt(c.l)} m</h3>
                <p className="planta__uso">{c.uso}</p>
              </div>
              <a href={ORCAMENTO_URL} {...novaAba} className="btn btn--primario">{UI.pdf} Orçar esta medida</a>
            </div>
            <ul className="inclui">
              {CARRETINHA_INCLUI.map((t) => <li key={t}><span className="check">{ICONS.check}</span>{t}</li>)}
            </ul>
            <p className="nota">Emplacamento e placa padrão Mercosul por conta do cliente, com o despachante de sua preferência.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Como funciona ---------------- */
function ComoFunciona() {
  return (
    <section id="como-funciona" className="secao">
      <div className="container">
        <Cabecalho sobre="Orçamento online" titulo="Seu orçamento em PDF em poucos minutos" texto="Sem cadastro e sem compromisso. Você monta, baixa o PDF e manda pra gente pelo WhatsApp." />
        <ol className="passos">
          {PASSOS.map(([t, d], i) => (
            <li className="passo" key={t} data-reveal style={{ "--d": `${i * 120}ms` }}>
              <span className="passo__n">{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
            </li>
          ))}
        </ol>
        <div className="faixa" data-reveal>
          <div>
            <h3>Faça já seu orçamento</h3>
          </div>
          <a href={ORCAMENTO_URL} {...novaAba} className="btn btn--escuro btn--grande">{UI.pdf} Abrir orçamento online {UI.arrow}</a>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Dúvidas ---------------- */
function Duvidas() {
  const [aberta, setAberta] = useState(0);
  return (
    <section id="duvidas" className="secao secao--alt">
      <div className="container duvidas">
        <div data-reveal>
          <Cabecalho sobre="Dúvidas frequentes" titulo="Perguntas que sempre chegam" texto="Não achou o que procurava? Chama no WhatsApp que a gente responde." alinhar="esq" />
          <a href={linkWhatsApp("Olá! Tenho uma dúvida.")} {...novaAba} className="btn btn--whats"><WhatsAppIcon /> Tirar dúvida no WhatsApp</a>
        </div>
        <div className="faq" data-reveal>
          {FAQ.map(([p, r], i) => {
            const on = aberta === i;
            return (
              <div className={`faq__item${on ? " aberto" : ""}`} key={p}>
                <button aria-expanded={on} onClick={() => setAberta(on ? -1 : i)}>
                  <span>{p}</span><span className="faq__ic">{UI.plus}</span>
                </button>
                <div className="faq__resp"><div><p>{r}</p></div></div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------------- Contato ---------------- */
function Contato() {
  const cards = [
    [UI.pin, "Endereço", <>{EMPRESA.endereco}<br />{EMPRESA.bairroCidade}<br />CEP {EMPRESA.cep}</>, linkMaps, "Como chegar"],
    [UI.phone, "Telefone", EMPRESA.telefone, linkTelefone, "Ligar agora"],
    [<WhatsAppIcon key="w" />, "WhatsApp", EMPRESA.telefone, linkWhatsApp(), "Enviar mensagem"],
    [UI.mail, "E-mail", EMPRESA.email, `mailto:${EMPRESA.email}`, "Enviar e-mail"],
  ];
  return (
    <section id="contato" className="secao">
      <div className="container">
        <Cabecalho sobre="Contato" titulo="Venha nos visitar em Blumenau" texto="Estamos no bairro Badenfurt. Fale com a gente pelo canal que preferir." />
        <div className="contato">
          <div className="contato__cards">
            {cards.map(([ic, t, v, href, acao], i) => (
              <a key={t} href={href} {...(href.startsWith("http") ? novaAba : {})} className={`contato-card${t === "WhatsApp" ? " contato-card--whats" : ""}`} data-reveal style={{ "--d": `${i * 80}ms` }}>
                <span className="contato-card__ic">{ic}</span>
                <div>
                  <small>{t}</small>
                  <p>{v}</p>
                  <span className="contato-card__acao">{acao} {UI.arrow}</span>
                </div>
              </a>
            ))}
          </div>
          <div className="mapa" data-reveal>
            <iframe
              title={`Mapa: ${enderecoCompleto}`}
              src={`https://www.google.com/maps?q=${mapsBusca}&output=embed`}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- Rodapé ---------------- */
function Rodape() {
  return (
    <footer className="rodape">
      <div className="container rodape__grade">
        <div>
          <img src="./assets/logo-branca.png" alt="RB Reboques & Soldas" className="rodape__logo" />
          <p className="rodape__frase">Precisão em cada solda, segurança em cada quilômetro.</p>
        </div>
        <div>
          <h4>Navegação</h4>
          <ul>{MENU.map(([id, n]) => <li key={id}><a href={`#${id}`}>{n}</a></li>)}</ul>
        </div>
        <div>
          <h4>Contato</h4>
          <ul>
            <li><a href={linkMaps} {...novaAba}>{enderecoCompleto}</a></li>
            <li><a href={linkTelefone}>Telefone: {EMPRESA.telefone}</a></li>
            <li><a href={linkWhatsApp()} {...novaAba}>WhatsApp: {EMPRESA.telefone}</a></li>
            <li><a href={`mailto:${EMPRESA.email}`}>{EMPRESA.email}</a></li>
            {EMPRESA.instagram && <li><a href={EMPRESA.instagram} {...novaAba}>Instagram</a></li>}
          </ul>
        </div>
        <div>
          <h4>Orçamento</h4>
          <p className="rodape__txt">Monte o seu e receba o PDF na hora.</p>
          <a href={ORCAMENTO_URL} {...novaAba} className="btn btn--primario">{UI.pdf} Orçamento online</a>
        </div>
      </div>
      <div className="container rodape__base">
        <span>© {new Date().getFullYear()} {EMPRESA.razaoSocial}</span>
        <span>Blumenau - SC</span>
      </div>
    </footer>
  );
}

/* ---------------- Botões flutuantes ---------------- */
function Flutuantes() {
  const rolou = useRolou(600);
  return (
    <div className="flutuantes">
      <button className={`topo-btn${rolou ? " visivel" : ""}`} onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label="Voltar ao topo">{UI.up}</button>
      <a href={linkWhatsApp()} {...novaAba} className="whats-float" aria-label="Falar no WhatsApp"><WhatsAppIcon /></a>
    </div>
  );
}

function Cabecalho({ sobre, titulo, texto, alinhar }) {
  return (
    <div className={`cabecalho${alinhar === "esq" ? " cabecalho--esq" : ""}`} data-reveal>
      <p className="sobretitulo">{sobre}</p>
      <h2>{titulo}</h2>
      {texto && <p className="cabecalho__txt">{texto}</p>}
    </div>
  );
}
