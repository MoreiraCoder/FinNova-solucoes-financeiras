import { useEffect, useRef, useState } from "react";
import Dashboard from "./Dashboard.jsx";
import Simulador from "./Simulador.jsx";
import CadastroModal from "./CadastroModal.jsx";
import { Acessibilidade, Carreiras, ComoFunciona, Conteudo, Ferramentas, Seguranca, Tarifas } from "./Extras.jsx";

// FinNova convertido de HTML + Tailwind CDN + script.js para Vite + React.
// O que era id + classe mexida na mão virou estado:
// modal, FAQ, simulador, chat, cards de produto e feedbacks dos formulários.
// O login abre o Dashboard.jsx, uma conta demonstrativa com dados fictícios:
// saldo, extrato com busca/filtro, Pix completo, cartão e investimentos.
// Simulador.jsx: aporte, período, % do CDI, gráfico e IR.
// CadastroModal.jsx: cadastro em 3 etapas com máscara e validação.
// O chat entende intenções e executa ações na página.
// Extras.jsx: como funciona, ferramentas, tarifas, segurança,
// conteúdo, carreiras, acessibilidade e preferências.
// O hero usa mockup desenhado em JSX, sem depender de imagem externa.
// Asset esperado na pasta public/ do projeto:
//   public/img/moeda.png                    (favicon, no index.html)

const produtos = [
  {
    icone: "pix",
    titulo: "Pix & Pagamentos",
    descricao:
      "Transferências instantâneas gratuitas 24 horas por dia, com limites ajustáveis via app.",
    itens: ["Chaves Ilimitadas", "Agendamento Inteligente", "QR Code Dinâmico"],
    acao: "Conhecer Pix",
    servico: "Pix e Pagamentos",
  },
  {
    icone: "cartao",
    titulo: "Cartão FinNova",
    descricao:
      "Débito e crédito sem anuidade, suporte a carteiras digitais e programa de recompensas.",
    itens: ["Cartão Virtual Instantâneo", "Cashback em compras", "Apple & Google Pay"],
    acao: "Pedir Cartão",
    servico: "Cartão FinNova",
  },
  {
    icone: "pj",
    titulo: "Soluções PJ",
    descricao:
      "Emissão de boletos, gestão de caixa, maquininha e tarifas simplificadas para PMEs.",
    itens: ["Gestão de Acessos", "Boletos com taxa fixa", "Extrato OFX para contabilidade"],
    acao: "Abrir Conta PJ",
    servico: "Conta PJ",
  },
  {
    icone: "rendimento",
    titulo: "Rendimento Fixo",
    descricao:
      "Seu dinheiro rendendo 100% do CDI desde o primeiro dia na conta, com liquidez diária.",
    itens: ["Garantido pelo FGC", "Sem IOF após 30 dias", "Resgate 24/7"],
    acao: "Simular Agora",
    href: "#simulador",
  },
];

const diferenciais = [
  {
    icone: "seguranca",
    titulo: "Segurança Bancária de Ponta",
    texto:
      "Criptografia de nível militar, biometria facial avançada e proteção garantida pelo Fundo Garantidor de Créditos (FGC).",
    detalhes: ["Alertas em tempo real", "Limite Pix ajustável", "Cartão virtual separado"],
    destino: "seguranca",
  },
  {
    icone: "atendimento",
    titulo: "Atendimento Humano 24/7",
    texto:
      "Chega de falar com robôs travados. Nossa equipe de especialistas está pronta para te atender a qualquer hora do dia ou da noite.",
    detalhes: ["Chat que executa ações", "Telefone 0800", "Ouvidoria na página"],
    destino: "faq",
  },
  {
    icone: "tarifas",
    titulo: "Zero Tarifas Escondidas",
    texto:
      "Transparência total. Sem taxa de manutenção de conta, sem anuidade no cartão e extrato simplificado.",
    detalhes: ["Tabela PF e PJ", "Comparação com banco tradicional", "Sem letra miúda"],
    destino: "tarifas",
  },
];

const depoimentos = [
  {
    texto:
      '"Troquei o banco tradicional pela FinNova na minha empresa PJ e a economia com tarifas de boleto e PIX foi surreal no primeiro mês."',
    iniciais: "RC",
    nome: "Ricardo Cavalcante",
    cargo: "Empresário - São Paulo",
    tipo: "Empresa",
    corAvatar: "bg-brand-dark text-white",
  },
  {
    texto:
      '"O app é extremamente fluido e o rendimento diário da conta faz uma baita diferença. O atendimento no WhatsApp resolveu minha dúvida em 2 minutos."',
    iniciais: "MS",
    nome: "Mariana Silva",
    cargo: "Designer Freelancer",
    tipo: "Pessoa física",
    corAvatar: "bg-brand-accent text-gray-900",
  },
  {
    texto:
      '"Cartão sem anuidade com limite justo e integração perfeita com Apple Pay. Não abro mão de usar no meu dia a dia."',
    iniciais: "FA",
    nome: "Felipe Almeida",
    cargo: "Engenheiro de Software",
    tipo: "Pessoa física",
    corAvatar: "bg-slate-700 text-white",
  },
];

const perguntas = [
  {
    pergunta: "A conta FinNova tem taxa de manutenção?",
    resposta:
      "Não! A abertura e manutenção da sua conta pessoal ou empresarial são 100% gratuitas, sem mensalidades nem taxas ocultas.",
  },
  {
    pergunta: "Como funciona o rendimento automático?",
    resposta:
      "Basta manter o saldo em conta. Todo o valor parado rende automaticamente 100% do CDI todos os dias úteis, com liquidez diária para resgate a qualquer momento.",
  },
  {
    pergunta: "Quais os documentos necessários para abrir a conta?",
    resposta:
      "Apenas um documento oficial com foto (RG ou CNH) e seu smartphone. O processo leva menos de 5 minutos direto no aplicativo.",
  },
];

const estatisticas = [
  ["+2M", "Clientes Ativos"],
  ["R$ 15Bi", "Transacionados/Ano"],
  ["99.8%", "Uptime da Plataforma"],
  ["4.8/5", "Avaliação nos Apps"],
];

const TITULO = "Sua conta digital, sem burocracia.";

const moeda = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });


function Icone({ nome, className = "w-7 h-7" }) {
  const caminhos = {
    pix: <path d="M13 2 4.5 13.5H11L9.5 22 19 10h-6.5L13 2Z" />,
    cartao: (
      <>
        <rect x="2.5" y="5" width="19" height="14" rx="2.5" />
        <path d="M2.5 10h19M6 15h4" />
      </>
    ),
    pj: (
      <>
        <rect x="3" y="7.5" width="18" height="12" rx="2" />
        <path d="M9 7.5V6a3 3 0 0 1 3-3v0a3 3 0 0 1 3 3v1.5M3 13h18" />
      </>
    ),
    rendimento: <path d="M4 19V5m0 14h16M7 15l4-4 3 2.5L19 8m0 0h-4m4 0v4" />,
    seguranca: (
      <>
        <path d="M12 3 5 5.8v5.4c0 4.4 2.9 7.6 7 9.3 4.1-1.7 7-4.9 7-9.3V5.8L12 3Z" />
        <path d="m9 11.5 2 2 4-4.5" />
      </>
    ),
    atendimento: (
      <>
        <path d="M4 13a8 8 0 0 1 16 0" />
        <rect x="3" y="13" width="4" height="6" rx="1.5" />
        <rect x="17" y="13" width="4" height="6" rx="1.5" />
        <path d="M19 19a3 3 0 0 1-3 2h-2" />
      </>
    ),
    tarifas: (
      <>
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="4.5" />
        <circle cx="12" cy="12" r="1" fill="currentColor" />
      </>
    ),
  };
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      {caminhos[nome]}
    </svg>
  );
}

function MockupDashboard({ aoEntrar }) {
  return (
    <div className="relative z-10 hidden xl:block xl:col-span-4 reveal" aria-label="Prévia da conta demo">
      <div className="bg-white text-gray-800 rounded-3xl shadow-2xl p-5 sm:p-6 rotate-0 sm:rotate-1 hover:rotate-0 transition-transform duration-500">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-gray-500">Conta demo</p>
            <p className="font-bold text-gray-900 mt-1">Olá, bem-vindo</p>
          </div>
          <span className="bg-brand-accent/20 text-brand-dark text-xs font-bold px-3 py-1 rounded-full">100% CDI</span>
        </div>
        <p className="text-sm text-gray-500 mt-6">Saldo disponível</p>
        <p className="text-3xl sm:text-4xl font-extrabold text-brand-dark mt-1">R$ 12.480,35</p>
        <svg viewBox="0 0 320 90" className="w-full h-24 mt-5" role="img" aria-label="Gráfico fictício de evolução do saldo">
          <path d="M0 78 C45 70 70 58 110 60 S175 38 215 34 S285 16 320 8 L320 90 L0 90 Z" fill="#00d66c" opacity="0.16" />
          <path d="M0 78 C45 70 70 58 110 60 S175 38 215 34 S285 16 320 8" fill="none" stroke="#00d66c" strokeWidth="4" strokeLinecap="round" />
        </svg>
        <div className="grid grid-cols-2 gap-3 mt-2">
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4">
            <p className="text-xs text-gray-500">Pix recebido</p>
            <p className="font-bold text-green-700 mt-1">+ R$ 850,00</p>
          </div>
          <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4">
            <p className="text-xs text-gray-500">Investido</p>
            <p className="font-bold text-brand-dark mt-1">R$ 8.500,00</p>
          </div>
        </div>
        <button type="button" onClick={aoEntrar} className="w-full mt-5 py-3 bg-brand-dark text-white font-semibold rounded-xl hover:bg-slate-800 transition cursor-pointer">
          Explorar esta conta
        </button>
      </div>
    </div>
  );
}

export default function App() {
  const [logado, setLogado] = useState(false);
  const [modalAberto, setModalAberto] = useState(false);
  const [feedbackLogin, setFeedbackLogin] = useState("");
  const [produtoAberto, setProdutoAberto] = useState(null);
  const [produtoDetalhe, setProdutoDetalhe] = useState(null);
  const [diferencialAberto, setDiferencialAberto] = useState(null);
  const [filtroDepoimento, setFiltroDepoimento] = useState("Todos");
  const [depoimentosCurtidos, setDepoimentosCurtidos] = useState([]);
  const [buscaAberta, setBuscaAberta] = useState(false);
  const [termoBusca, setTermoBusca] = useState("");
  const [progresso, setProgresso] = useState(0);
  const [toast, setToast] = useState("");
  const [faqAberta, setFaqAberta] = useState(null);
  const [chatDigitando, setChatDigitando] = useState(false);
  const [chatAberto, setChatAberto] = useState(false);
  const [mensagens, setMensagens] = useState([
    {
      de: "suporte",
      texto:
        "Olá! 👋 Seja bem-vindo ao atendimento online FinNova. Como podemos te ajudar hoje?",
    },
  ]);
  const [textoChat, setTextoChat] = useState("");
  const [titulo, setTitulo] = useState("");
  const mensagensRef = useRef(null);
  const chatTimerRef = useRef(null);

  // Conta demo entra no histórico do navegador: os botões laterais do
  // mouse (voltar/avançar) e o voltar do celular alternam entre a
  // landing e o dashboard, igual a uma navegação de verdade.
  function entrarDemo() {
    if (window.history.state?.finnova !== "dashboard") {
      window.history.pushState({ finnova: "dashboard" }, "");
    }
    setLogado(true);
  }

  function sairDemo() {
    if (window.history.state?.finnova === "dashboard") {
      window.history.back();
    } else {
      setLogado(false);
    }
  }

  useEffect(() => {
    function aoNavegar(evento) {
      setLogado(evento.state?.finnova === "dashboard");
      window.scrollTo({ top: 0 });
    }
    window.addEventListener("popstate", aoNavegar);
    return () => window.removeEventListener("popstate", aoNavegar);
  }, []);

  // Efeito de digitação do título (era o typewriter do script.js).
  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      i += 1;
      setTitulo(TITULO.slice(0, i));
      if (i >= TITULO.length) clearInterval(timer);
    }, 55);
    return () => clearInterval(timer);
  }, []);

  // Reveal ao rolar (era o IntersectionObserver do script.js).
  useEffect(() => {
    const observador = new IntersectionObserver(
      (entradas) => {
        entradas.forEach((entrada) => {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("active");
            observador.unobserve(entrada.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observador.observe(el));
    return () => observador.disconnect();
    // Reobserva quando o filtro de depoimentos troca os cards na tela.
  }, [filtroDepoimento]);

  // Mantém a última mensagem do chat visível.
  useEffect(() => {
    const caixa = mensagensRef.current;
    if (caixa) caixa.scrollTop = caixa.scrollHeight;
  }, [mensagens, chatAberto]);

  useEffect(() => {
    function aoRolar() {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      setProgresso(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    }
    function aoTeclar(e) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setBuscaAberta((aberta) => !aberta);
      }
      if (e.key === "Escape") {
        setBuscaAberta(false);
        setProdutoDetalhe(null);
      }
    }
    aoRolar();
    window.addEventListener("scroll", aoRolar, { passive: true });
    window.addEventListener("keydown", aoTeclar);
    return () => {
      window.removeEventListener("scroll", aoRolar);
      window.removeEventListener("keydown", aoTeclar);
    };
  }, []);

  function mostrarToast(texto) {
    setToast(texto);
    window.setTimeout(() => setToast(""), 2600);
  }

  async function compartilhar() {
    const dados = { title: "FinNova", text: "Projeto demonstrativo de banco digital", url: window.location.href };
    try {
      if (navigator.share) await navigator.share(dados);
      else {
        await navigator.clipboard.writeText(window.location.href);
        mostrarToast("Link da página copiado.");
      }
    } catch {
      mostrarToast("Compartilhamento cancelado.");
    }
  }

  function enviarLogin(e) {
    e.preventDefault();
    // Demonstração: nenhum dado digitado é guardado ou enviado.
    // Qualquer preenchimento abre a conta fictícia do Dashboard.
    e.currentTarget.reset();
    setFeedbackLogin("");
    entrarDemo();
    window.scrollTo({ top: 0 });
  }

  function rolarPara(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function responderChat(texto) {
    const normalizado = texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    const intencoes = [
      {
        palavras: ["abrir conta", "criar conta", "cadastro", "cadastrar"],
        resposta: "Boa! Abri o cadastro em etapas pra ti. É demonstração, usa dados fictícios.",
        acao: () => setModalAberto(true),
      },
      {
        palavras: ["simular", "simulador", "rendimento", "investir", "cdi"],
        resposta: "Te levei pro simulador. Mexe no aporte, no período e no percentual do CDI que o gráfico responde na hora.",
        acao: () => rolarPara("simulador"),
      },
      {
        palavras: ["dashboard", "conta demo", "entrar", "login", "acessar"],
        resposta: "Entrando na conta demo. Lá dentro tem saldo, extrato, Pix, cartão e investimentos funcionando.",
        acao: () => {
          entrarDemo();
          window.scrollTo({ top: 0 });
        },
      },
      {
        palavras: ["pix", "cartao", "produto", "pj", "empresa"],
        resposta: "Esses são os produtos. Clica num card pra abrir os detalhes e solicitar.",
        acao: () => rolarPara("produtos"),
      },
      {
        palavras: ["tarifa", "taxa", "anuidade", "preco", "custa"],
        resposta: "Conta e cartão sem anuidade e sem taxa de manutenção. As dúvidas mais comuns estão aqui embaixo.",
        acao: () => rolarPara("tarifas"),
      },
      {
        palavras: ["seguranca", "seguro", "golpe", "fraude"],
        resposta: "Segurança é um dos diferenciais: criptografia, biometria e cobertura do FGC na narrativa do produto. Te mostrei a seção.",
        acao: () => rolarPara("seguranca"),
      },
      {
        palavras: ["ferramenta", "cashback", "qr", "meta", "boleto"],
        resposta: "Te levei pras ferramentas: cartão, QR Pix demo, economia PJ e planejador de metas.",
        acao: () => rolarPara("ferramentas"),
      },
      {
        palavras: ["vaga", "trabalhar", "carreira", "emprego"],
        resposta: "Essas são as vagas demonstrativas, com filtro por área e candidatura na página.",
        acao: () => rolarPara("carreiras"),
      },
      {
        palavras: ["acessibilidade", "fonte", "contraste", "cookie"],
        resposta: "Aqui tu ajusta tamanho do texto, contraste, movimento e cookies.",
        acao: () => rolarPara("acessibilidade"),
      },
      {
        palavras: ["atendente", "humano", "telefone", "ouvidoria", "falar com"],
        resposta: "No produto real, o atendimento humano funciona 24/7 pelo 0800 700 2026. Aqui no demo eu resolvo o que der pela página mesmo.",
      },
      {
        palavras: ["duvida", "pergunta", "faq", "ajuda"],
        resposta: "Te levei pras perguntas frequentes. Se não achar, me pergunta de outro jeito.",
        acao: () => rolarPara("faq"),
      },
      {
        palavras: ["ola", "oi", "bom dia", "boa tarde", "boa noite"],
        resposta: "Olá! Posso abrir teu cadastro, te levar pro simulador ou entrar contigo na conta demo. O que tu quer?",
      },
    ];

    const intencao = intencoes.find((item) =>
      item.palavras.some((palavra) => normalizado.includes(palavra)),
    );

    return (
      intencao || {
        resposta:
          "Ainda não sei responder isso no demo. Tenta pedir: abrir conta, simular rendimento, entrar na conta demo, ver produtos ou falar com atendente.",
      }
    );
  }

  function enviarMensagem(texto) {
    const limpo = texto.trim();
    if (!limpo || chatDigitando) return;
    const { resposta, acao } = responderChat(limpo);
    setMensagens((atuais) => [...atuais, { de: "visitante", texto: limpo }]);
    setTextoChat("");
    setChatDigitando(true);
    window.clearTimeout(chatTimerRef.current);
    chatTimerRef.current = window.setTimeout(() => {
      setMensagens((atuais) => [...atuais, { de: "suporte", texto: resposta }]);
      setChatDigitando(false);
      if (acao) window.setTimeout(acao, 450);
    }, 700);
  }

  // Busca rápida sem depender de acento: "seguranca", "cartao" e "boleto"
  // encontram a seção certa, igual ao chat.
  const normalizarBusca = (texto) =>
    texto
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

  const atalhosBusca = [
    ["Abrir conta demo", () => setModalAberto(true), "cadastro criar conta pj empresa"],
    ["Entrar na conta demo", () => { entrarDemo(); window.scrollTo({ top: 0 }); }, "dashboard login acessar saldo extrato"],
    ["Produtos", () => rolarPara("produtos"), "pix cartao pj rendimento"],
    ["Como funciona", () => rolarPara("como-funciona"), "etapas abrir investir"],
    ["Simulador de rendimento", () => rolarPara("simulador"), "cdi investir poupanca ir aporte"],
    ["Ferramentas e QR Pix", () => rolarPara("ferramentas"), "cashback cartao boleto meta qr pix pj"],
    ["Tarifas", () => rolarPara("tarifas"), "taxa anuidade preco custa"],
    ["Segurança", () => rolarPara("seguranca"), "golpe fraude senha biometria"],
    ["Guias financeiros", () => rolarPara("conteudo"), "artigo aprender cdi cashback"],
    ["Vagas", () => rolarPara("carreiras"), "trabalhar carreira emprego candidatura"],
    ["Acessibilidade e cookies", () => rolarPara("acessibilidade"), "fonte contraste movimento privacidade"],
    ["Perguntas frequentes", () => rolarPara("faq"), "duvida ajuda pergunta ouvidoria"],
  ];

  const resultadosBusca = atalhosBusca.filter(([rotulo, , chaves]) =>
    normalizarBusca(`${rotulo} ${chaves}`).includes(normalizarBusca(termoBusca.trim())),
  );

  if (logado) {
    return <Dashboard aoSair={sairDemo} />;
  }

  return (
    <div id="inicio" className="font-sans bg-gray-100 text-gray-800 antialiased min-h-screen relative">
      <div className="fixed top-0 left-0 h-1 bg-brand-accent z-[60] transition-[width] duration-150" style={{ width: `${progresso}%` }} aria-hidden="true" />
      {toast && <div role="status" className="fixed left-1/2 -translate-x-1/2 bottom-24 z-[70] bg-brand-dark text-white font-semibold px-5 py-3 rounded-2xl sm:rounded-full shadow-2xl w-[calc(100vw-2rem)] max-w-md text-center">{toast}</div>}
      <div className="bg-white text-gray-600 text-xs sm:text-sm px-4 sm:px-16 py-2 flex justify-between items-center border-b border-gray-200">
        <div>
          Atendimento:{" "}
          <a href="tel:08007002026" className="hover:underline font-medium text-gray-800">
            0800 700 2026
          </a>{" "}
          |{" "}
          <a href="#faq" className="hover:underline text-gray-700">
            Ouvidoria
          </a>
        </div>
        <nav aria-label="Links úteis superiores" className="space-x-6 hidden sm:block font-normal">
          <button
            type="button"
            onClick={() => setChatAberto(true)}
            className="hover:underline text-brand-dark font-medium transition inline-flex items-center gap-1 focus:outline-none cursor-pointer"
          >
            <span className="w-2 h-2 rounded-full bg-green-500 inline-block"></span>
            Chat Online
          </button>
          <a href="#seguranca" className="hover:underline text-gray-700 transition">
            Segurança
          </a>
          <a href="#carreiras" className="hover:underline text-gray-700 transition">
            Trabalhe Conosco
          </a>
          <a href="#acessibilidade" className="hover:underline text-gray-700 transition">
            Acessibilidade
          </a>
        </nav>
      </div>

      <header className="bg-white shadow-sm sticky top-0 z-40 px-4 sm:px-16 py-3 sm:py-6 flex flex-wrap justify-between items-center gap-3 sm:gap-6">
        <a
          href="#inicio"
          className="text-2xl sm:text-3xl font-bold text-gray-900 tracking-tight hover:opacity-80 transition focus:outline-none"
          aria-label="FinNova Página Inicial"
        >
          Fin<span className="text-brand-accent">Nova</span>
        </a>

        <nav aria-label="Menu principal" className="hidden md:block">
          <ul className="flex space-x-6 xl:space-x-8 text-base font-normal text-gray-700">
            {[
              ["#produtos", "Produtos"],
              ["#ferramentas", "Ferramentas"],
              ["#simulador", "Rendimento"],
              ["#tarifas", "Tarifas"],
              ["#faq", "Dúvidas"],
            ].map(([href, rotulo]) => (
              <li key={href}>
                <a href={href} className="hover:text-brand-light focus:text-brand-light transition">
                  {rotulo}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="grid w-full grid-cols-[auto_1fr_1fr] items-center gap-2 sm:flex sm:w-auto sm:gap-4">
          <button type="button" onClick={() => setBuscaAberta(true)} className="px-3 sm:px-4 py-2.5 text-sm font-semibold border border-gray-300 rounded-lg hover:border-brand-accent transition cursor-pointer whitespace-nowrap" aria-label="Buscar no site">
            Buscar <span className="hidden lg:inline text-gray-400">Ctrl K</span>
          </button>
          <button type="button" onClick={compartilhar} className="hidden sm:block px-4 py-2.5 text-sm font-semibold border border-gray-300 rounded-lg hover:border-brand-accent transition cursor-pointer">
            Compartilhar
          </button>
          <a
            href="#login"
            className="px-2 sm:px-6 py-2.5 sm:py-3 text-[13px] sm:text-base font-medium text-center whitespace-nowrap text-gray-800 border border-gray-800 rounded-lg hover:bg-gray-900 hover:text-white transition cursor-pointer"
          >
            Acessar Conta
          </a>
          <button
            type="button"
            aria-haspopup="dialog"
            aria-expanded={modalAberto}
            onClick={() => setModalAberto(true)}
            className="px-2 sm:px-6 py-2.5 sm:py-3 text-[13px] sm:text-base font-medium whitespace-nowrap text-gray-900 bg-brand-accent rounded-lg hover:brightness-95 transition shadow-sm active:scale-95 cursor-pointer"
          >
            Abra sua Conta
          </button>
        </div>
      </header>

      <main>
        <CadastroModal
          aberto={modalAberto}
          aoFechar={() => setModalAberto(false)}
          aoEntrarDemo={() => {
            setModalAberto(false);
            entrarDemo();
            window.scrollTo({ top: 0 });
          }}
        />

        <section
          aria-label="Apresentação Principal"
          className="relative bg-brand-dark text-white px-4 sm:px-12 lg:px-16 py-12 sm:py-16 lg:py-20 grid lg:grid-cols-12 gap-8 lg:gap-10 items-center overflow-hidden"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_20%,rgba(0,214,108,0.22),transparent_34%),radial-gradient(circle_at_82%_8%,rgba(26,62,104,0.9),transparent_42%)]" aria-hidden="true"></div>
          <div className="absolute inset-0 opacity-[0.13] bg-[linear-gradient(rgba(255,255,255,0.35)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.35)_1px,transparent_1px)] bg-[size:56px_56px]" aria-hidden="true"></div>

          <div className="relative z-10 lg:col-span-7 xl:col-span-4 space-y-4 sm:space-y-6 text-left">
            <h1 className="text-3xl sm:text-5xl lg:text-6xl 2xl:text-7xl font-extrabold leading-tight sm:leading-[1.1] text-white drop-shadow-md tracking-tight typing-cursor min-h-[90px] sm:min-h-[120px]">
              {titulo}
            </h1>
            <p className="text-base sm:text-xl lg:text-2xl text-gray-200 font-normal drop-shadow max-w-2xl leading-relaxed reveal">
              Soluções completas para gestão de conta digital, Pix PJ, cartões sem
              anuidade e rendimentos automáticos para o seu dia a dia.
            </p>
            <div className="flex flex-wrap gap-3 pt-1">
              <button type="button" onClick={() => setModalAberto(true)} className="px-6 py-3.5 bg-brand-accent text-gray-900 font-bold rounded-xl hover:brightness-95 transition cursor-pointer">
                Abrir conta demo
              </button>
              <a href="#simulador" className="px-6 py-3.5 border border-white/35 text-white font-semibold rounded-xl hover:bg-white/10 transition">
                Simular rendimento
              </a>
            </div>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm text-gray-200 pt-1">
              <li>✓ Sem anuidade</li>
              <li>✓ Pix ilimitado</li>
              <li>✓ 100% do CDI</li>
            </ul>
          </div>

          <MockupDashboard
            aoEntrar={() => {
              entrarDemo();
              window.scrollTo({ top: 0 });
            }}
          />

          <div
            id="login"
            className="relative z-10 lg:col-span-5 xl:col-span-4 bg-white text-gray-800 p-5 sm:p-7 rounded-2xl shadow-2xl w-full max-w-md mx-auto lg:ml-auto lg:mr-0 border border-gray-100 reveal scroll-mt-28 mt-2 lg:mt-0"
          >
            <h2 className="text-lg sm:text-xl font-bold text-gray-900 mb-3 sm:mb-4">
              Acesse seu Internet Banking
            </h2>

            {feedbackLogin && (
              <div
                role="alert"
                className="mb-3 p-2.5 text-xs rounded-lg text-center font-normal bg-brand-accent/10 text-brand-dark border border-brand-accent/30"
              >
                {feedbackLogin}
              </div>
            )}

            <form onSubmit={enviarLogin} className="space-y-3.5 sm:space-y-4">
              <div>
                <label
                  htmlFor="cpf"
                  className="block text-[11px] font-semibold text-gray-600 uppercase tracking-wider mb-1"
                >
                  CPF ou CNPJ
                </label>
                <input
                  type="text"
                  id="cpf"
                  maxLength={18}
                  placeholder="000.000.000-00"
                  required
                  className="w-full p-3 border border-gray-300 text-gray-800 font-normal text-sm rounded-lg focus:ring-2 focus:ring-brand-accent outline-none transition appearance-none"
                />
              </div>

              <div>
                <div className="flex justify-between items-center mb-1">
                  <label
                    htmlFor="senha"
                    className="block text-[11px] font-semibold text-gray-600 uppercase tracking-wider"
                  >
                    Senha de Acesso
                  </label>
                  <button
                    type="button"
                    onClick={() =>
                      setFeedbackLogin(
                        "Projeto demonstrativo: a recuperação de senha não está disponível nesta página.",
                      )
                    }
                    className="text-xs text-brand-dark font-semibold hover:underline focus:outline-none cursor-pointer"
                  >
                    Esqueceu?
                  </button>
                </div>
                <input
                  type="password"
                  id="senha"
                  placeholder="••••••••"
                  required
                  className="w-full p-3 border border-gray-300 text-gray-800 font-normal text-sm rounded-lg focus:ring-2 focus:ring-brand-accent outline-none transition appearance-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-brand-accent text-gray-900 font-semibold text-base rounded-lg hover:brightness-95 active:scale-[0.99] transition shadow-sm mt-1 flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>Entrar na Conta</span>
              </button>
            </form>

            <button
              type="button"
              onClick={() => {
                setFeedbackLogin("");
                entrarDemo();
                window.scrollTo({ top: 0 });
              }}
              className="w-full py-3 mt-3 border-2 border-brand-dark text-brand-dark font-semibold text-sm rounded-lg hover:bg-brand-dark hover:text-white transition cursor-pointer"
            >
              Entrar direto na conta demo
            </button>
            <p className="text-[11px] text-gray-500 text-center mt-3">
              Projeto demonstrativo: não use CPF nem senha reais. Nada é enviado ou guardado.
            </p>
          </div>
        </section>

        <section aria-label="Estatísticas da Empresa" className="bg-brand-dark text-white py-14 sm:py-16 px-4 sm:px-16">
          <div className="max-w-[1800px] mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 text-center reveal">
            {estatisticas.map(([numero, rotulo], indice) => (
              <button key={rotulo} type="button" onClick={() => rolarPara(["produtos", "ferramentas", "seguranca", "conteudo"][indice])} className="space-y-2 rounded-2xl p-3 hover:bg-white/10 transition cursor-pointer">
                <span className="block text-3xl sm:text-5xl font-bold text-brand-accent">{numero}</span>
                <span className="block text-gray-300 text-sm sm:text-base font-normal">{rotulo}</span>
              </button>
            ))}
          </div>
        </section>

        <section id="produtos" className="px-4 sm:px-16 py-16 sm:py-28 max-w-[1800px] mx-auto">
          <div className="text-center mb-12 sm:mb-16 space-y-3 sm:space-y-4 reveal">
            <h2 className="text-3xl sm:text-5xl font-bold text-gray-900">
              Nossos Produtos e Serviços
            </h2>
            <p className="text-base sm:text-xl text-gray-600 font-normal">
              Clique em um card para ver mais detalhes e solicitar o serviço.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 items-start">
            {produtos.map((produto, indice) => {
              const aberto = produtoAberto === indice;
              return (
                <div
                  key={produto.titulo}
                  tabIndex={0}
                  role="button"
                  aria-expanded={aberto}
                  onClick={() => setProdutoAberto(aberto ? null : indice)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setProdutoAberto(aberto ? null : indice);
                    }
                  }}
                  className="bg-white p-6 sm:p-8 rounded-2xl border border-gray-200 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer overflow-hidden group focus:outline-none"
                >
                  <div className="w-14 h-14 mb-5 rounded-2xl bg-brand-accent/15 text-brand-dark flex items-center justify-center transition-transform group-hover:scale-110">
                    <Icone nome={produto.icone} className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900 mb-2 sm:mb-3">
                    {produto.titulo}
                  </h3>
                  <p className="text-gray-600 font-normal text-sm sm:text-base leading-relaxed">
                    {produto.descricao}
                  </p>

                  <div
                    className={`overflow-hidden transition-all duration-500 ease-in-out border-t border-gray-100 ${
                      aberto ? "max-h-96 opacity-100 mt-4" : "max-h-0 opacity-0 mt-0"
                    }`}
                  >
                    <ul className="text-xs sm:text-sm text-gray-600 space-y-2 pt-4">
                      {produto.itens.map((item) => (
                        <li key={item} className="flex items-center gap-2">
                          <span className="text-brand-accent font-bold">✓</span> {item}
                        </li>
                      ))}
                    </ul>
                    <button type="button" onClick={(e) => { e.stopPropagation(); setProdutoDetalhe(produto); }} className="mt-4 w-full py-2.5 border border-brand-dark text-brand-dark rounded-lg text-xs sm:text-sm font-bold hover:bg-brand-accent/10 transition cursor-pointer">
                      Ver detalhes completos
                    </button>
                    {produto.href ? (
                      <a
                        href={produto.href}
                        onClick={(e) => e.stopPropagation()}
                        className="block text-center mt-4 w-full py-2.5 bg-brand-dark text-white rounded-lg text-xs sm:text-sm font-medium hover:bg-slate-800 transition"
                      >
                        {produto.acao}
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setModalAberto(true);
                        }}
                        className="mt-4 w-full py-2.5 bg-brand-dark text-white rounded-lg text-xs sm:text-sm font-medium hover:bg-slate-800 transition cursor-pointer"
                      >
                        {produto.acao}
                      </button>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section
          id="diferenciais"
          className="bg-white py-16 sm:py-24 px-4 sm:px-16 border-y border-gray-200"
        >
          <div className="max-w-[1800px] mx-auto">
            <div className="text-center mb-12 sm:mb-16 space-y-3 sm:space-y-4 reveal">
              <h2 className="text-3xl sm:text-5xl font-bold text-gray-900">
                Por que escolher a FinNova?
              </h2>
              <p className="text-base sm:text-xl text-gray-600 font-normal">
                Construímos uma experiência financeira moderna e sem burocracias.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-8 sm:gap-10">
              {diferenciais.map((item) => {
                const aberto = diferencialAberto === item.titulo;
                return (
                <article
                  key={item.titulo}
                  className="p-6 sm:p-8 bg-gray-50 rounded-2xl border border-gray-200 space-y-4 reveal"
                >
                  <div className="w-14 h-14 bg-brand-accent/20 text-brand-dark rounded-2xl flex items-center justify-center">
                    <Icone nome={item.icone} className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-gray-900">{item.titulo}</h3>
                  <p className="text-gray-600 font-normal text-sm sm:text-base leading-relaxed">
                    {item.texto}
                  </p>
                  <button type="button" aria-expanded={aberto} onClick={() => setDiferencialAberto(aberto ? null : item.titulo)} className="font-bold text-brand-dark hover:underline cursor-pointer">
                    {aberto ? "Fechar detalhes" : "Ver como funciona"}
                  </button>
                  {aberto && (
                    <div className="border-t border-gray-200 pt-4 space-y-3">
                      <ul className="space-y-2 text-sm text-gray-700">
                        {item.detalhes.map((detalhe) => <li key={detalhe}>✓ {detalhe}</li>)}
                      </ul>
                      <button type="button" onClick={() => rolarPara(item.destino)} className="px-5 py-2.5 bg-brand-dark text-white font-bold rounded-xl cursor-pointer">Abrir seção</button>
                    </div>
                  )}
                </article>
                );
              })}
            </div>
          </div>
        </section>

        <ComoFunciona aoAbrirCadastro={() => setModalAberto(true)} aoEntrarDemo={() => { entrarDemo(); window.scrollTo({ top: 0 }); }} />

        <Simulador />

        <Ferramentas />

        <Tarifas aoAbrirCadastro={() => setModalAberto(true)} />

        <Seguranca />

        <section
          aria-label="Depoimentos de Clientes"
          className="py-16 sm:py-24 px-4 sm:px-16 bg-white border-t border-gray-200"
        >
          <div className="max-w-[1800px] mx-auto">
            <div className="text-center mb-12 sm:mb-16 space-y-3 sm:space-y-4 reveal">
              <h2 className="text-3xl sm:text-5xl font-bold text-gray-900">
                O que dizem nossos clientes
              </h2>
              <p className="text-base sm:text-xl text-gray-600 font-normal">
                A opinião de quem já simplificou a rotina financeira conosco.
              </p>
            </div>

            <div className="flex justify-center gap-2 mb-8">
              {["Todos", "Pessoa física", "Empresa"].map((filtro) => (
                <button key={filtro} type="button" onClick={() => setFiltroDepoimento(filtro)} className={`px-5 py-2.5 rounded-full font-bold cursor-pointer ${filtroDepoimento === filtro ? "bg-brand-dark text-white" : "bg-gray-100 border border-gray-300"}`}>{filtro}</button>
              ))}
            </div>
            <div className="grid md:grid-cols-3 gap-6 sm:gap-8">
              {depoimentos.filter((depoimento) => filtroDepoimento === "Todos" || depoimento.tipo === filtroDepoimento).map((depoimento) => (
                <div
                  key={depoimento.nome}
                  className="p-6 sm:p-8 bg-gray-50 rounded-2xl border border-gray-200 space-y-4 reveal"
                >
                  <div
                    className="flex text-yellow-500 text-lg sm:text-xl"
                    aria-label="5 de 5 estrelas"
                  >
                    ★★★★★
                  </div>
                  <p className="text-gray-600 font-normal italic text-sm sm:text-base leading-relaxed">
                    {depoimento.texto}
                  </p>
                  <div className="pt-4 border-t border-gray-200 flex items-center gap-3">
                    <div
                      className={`w-10 h-10 rounded-full font-semibold flex items-center justify-center ${depoimento.corAvatar}`}
                    >
                      {depoimento.iniciais}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900 text-sm">{depoimento.nome}</p>
                      <p className="text-xs text-gray-500">{depoimento.cargo}</p>
                    </div>
                    <button type="button" aria-pressed={depoimentosCurtidos.includes(depoimento.nome)} aria-label={`Curtir depoimento de ${depoimento.nome}`} onClick={() => setDepoimentosCurtidos((atuais) => atuais.includes(depoimento.nome) ? atuais.filter((nome) => nome !== depoimento.nome) : [...atuais, depoimento.nome])} className={`px-3 py-2 rounded-full border font-bold cursor-pointer ${depoimentosCurtidos.includes(depoimento.nome) ? "bg-brand-accent/20 border-brand-accent" : "border-gray-300"}`}>
                      ♥ {depoimentosCurtidos.includes(depoimento.nome) ? 1 : 0}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        <Conteudo />

        <Carreiras />

        <Acessibilidade />

        <section id="faq" className="py-16 sm:py-24 px-4 sm:px-16 bg-gray-100 border-t border-gray-200">
          <div className="max-w-6xl mx-auto space-y-8">
            <div className="text-center space-y-3 sm:space-y-4 reveal">
              <h2 className="text-3xl sm:text-5xl font-bold text-gray-900">
                Perguntas Frequentes
              </h2>
              <p className="text-base sm:text-xl text-gray-600 font-normal">
                Tire suas dúvidas antes de abrir sua conta gratuita.
              </p>
            </div>

            <div className="space-y-4 reveal">
              {perguntas.map((item, indice) => {
                const aberta = faqAberta === indice;
                return (
                  <div
                    key={item.pergunta}
                    className="bg-white rounded-xl border border-gray-200 overflow-hidden"
                  >
                    <button
                      type="button"
                      aria-expanded={aberta}
                      aria-controls={`faq-ans-${indice + 1}`}
                      id={`faq-btn-${indice + 1}`}
                      onClick={() => setFaqAberta(aberta ? null : indice)}
                      className="w-full p-5 sm:p-6 text-left font-medium text-base sm:text-lg text-gray-800 flex justify-between items-center hover:bg-gray-50 transition cursor-pointer"
                    >
                      <span>{item.pergunta}</span>
                      <span
                        className="text-xl sm:text-2xl font-light text-gray-500"
                        aria-hidden="true"
                      >
                        {aberta ? "−" : "+"}
                      </span>
                    </button>
                    {aberta && (
                      <div
                        id={`faq-ans-${indice + 1}`}
                        role="region"
                        aria-labelledby={`faq-btn-${indice + 1}`}
                        className="px-5 sm:px-6 pb-5 sm:pb-6 text-gray-600 font-normal text-sm sm:text-base leading-relaxed border-t border-gray-100 pt-4"
                      >
                        {item.resposta}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
        {chatAberto && (
          <div
            className="w-[calc(100vw-2rem)] max-w-sm sm:w-96 sm:max-w-none bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden mb-4 transition-all duration-300 origin-bottom-right"
            role="dialog"
            aria-labelledby="chat-header-title"
          >
            <div className="bg-brand-dark text-white p-4 flex justify-between items-center">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-9 h-9 rounded-full bg-brand-accent text-gray-900 font-bold flex items-center justify-center text-sm">
                    💬
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 border-2 border-brand-dark rounded-full"></span>
                </div>
                <div>
                  <h3 id="chat-header-title" className="font-bold text-sm leading-tight">
                    Suporte FinNova
                  </h3>
                  <p className="text-[11px] text-gray-300">
                    Atendimento Online • Resposta em minutos
                  </p>
                </div>
              </div>
              <button
                type="button"
                aria-label="Fechar atendimento online"
                onClick={() => setChatAberto(false)}
                className="text-gray-300 hover:text-white text-xl p-1 focus:outline-none cursor-pointer"
              >
                ×
              </button>
            </div>

            <div
              ref={mensagensRef}
              className="p-4 h-72 overflow-y-auto space-y-3 bg-gray-50 text-xs sm:text-sm"
            >
              {mensagens.map((mensagem, indice) =>
                mensagem.de === "suporte" ? (
                  <div key={indice} className="flex items-start gap-2">
                    <div className="w-7 h-7 rounded-full bg-brand-dark text-white flex items-center justify-center text-xs font-bold shrink-0">
                      FN
                    </div>
                    <div className="bg-white p-3 rounded-2xl rounded-tl-none shadow-sm border border-gray-200 text-gray-800 max-w-[80%]">
                      {mensagem.texto}
                    </div>
                  </div>
                ) : (
                  <div key={indice} className="flex justify-end">
                    <div className="bg-brand-accent/20 p-3 rounded-2xl rounded-tr-none shadow-sm border border-brand-accent/30 text-gray-800 max-w-[80%]">
                      {mensagem.texto}
                    </div>
                  </div>
                ),
              )}
            </div>

            {chatDigitando && (
              <div className="px-4 py-2 bg-gray-50 text-xs text-gray-500" role="status">
                Suporte FinNova está digitando...
              </div>
            )}

            <div className="px-4 py-2 bg-white border-t border-gray-100 flex gap-2 overflow-x-auto text-xs scrollbar-none">
              {["Abrir conta", "Simular rendimento", "Entrar na conta demo", "Ver produtos", "Falar com atendente"].map((atalho) => (
                <button
                  key={atalho}
                  type="button"
                  onClick={() => enviarMensagem(atalho)}
                  className="shrink-0 px-3 py-1.5 bg-gray-100 hover:bg-brand-accent/20 hover:text-brand-dark rounded-full transition text-gray-700 cursor-pointer"
                >
                  {atalho}
                </button>
              ))}
            </div>

            <form
              onSubmit={(e) => {
                e.preventDefault();
                enviarMensagem(textoChat);
              }}
              className="p-3 bg-white border-t border-gray-200 flex gap-2"
            >
              <input
                type="text"
                value={textoChat}
                onChange={(e) => setTextoChat(e.target.value)}
                placeholder="Digite sua mensagem..."
                required
                className="flex-1 px-3 py-2 text-xs sm:text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent outline-none"
              />
              <button
                type="submit"
                className="px-3 py-2 bg-brand-accent text-gray-900 rounded-lg font-semibold hover:brightness-95 transition text-xs sm:text-sm shrink-0 flex items-center gap-1 cursor-pointer"
              >
                <span>Enviar</span>
              </button>
            </form>
          </div>
        )}

        <button
          type="button"
          aria-expanded={chatAberto}
          aria-label="Abrir Atendimento Online"
          onClick={() => setChatAberto((aberto) => !aberto)}
          className="bg-brand-dark text-white p-4 rounded-full shadow-2xl hover:bg-slate-800 transition-all transform hover:scale-105 active:scale-95 flex items-center gap-3 border-2 border-brand-accent focus:outline-none cursor-pointer"
        >
          <span className="relative flex h-3 w-3">
            <span className="online-pulse absolute inline-flex h-full w-full rounded-full bg-brand-accent opacity-75"></span>
            <span className="relative inline-flex rounded-full h-3 w-3 bg-brand-accent"></span>
          </span>
          <span className="hidden sm:inline text-sm font-semibold pr-1">Atendimento Online</span>
          <svg className="w-6 h-6 fill-current text-brand-accent" viewBox="0 0 24 24">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H5.2L4 17.2V4h16v12z" />
          </svg>
        </button>
      </div>

      {produtoDetalhe && (
        <div className="fixed inset-0 z-[65] bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="produto-detalhe-titulo" onClick={(e) => e.target === e.currentTarget && setProdutoDetalhe(null)}>
          <article className="bg-white rounded-3xl w-[calc(100vw-2rem)] max-w-lg p-6 sm:p-9 relative max-h-[92dvh] overflow-y-auto">
            <button type="button" aria-label="Fechar detalhes do produto" onClick={() => setProdutoDetalhe(null)} className="absolute top-4 right-5 text-3xl cursor-pointer">×</button>
            <div className="w-14 h-14 rounded-2xl bg-brand-accent/15 text-brand-dark flex items-center justify-center"><Icone nome={produtoDetalhe.icone} className="w-8 h-8" /></div>
            <h2 id="produto-detalhe-titulo" className="text-3xl font-bold mt-5">{produtoDetalhe.titulo}</h2>
            <p className="text-gray-600 mt-3 leading-relaxed">{produtoDetalhe.descricao}</p>
            <ul className="mt-6 space-y-3">{produtoDetalhe.itens.map((item) => <li key={item} className="bg-gray-50 border border-gray-200 rounded-2xl p-4 font-semibold">✓ {item}</li>)}</ul>
            <button type="button" onClick={() => { setProdutoDetalhe(null); if (produtoDetalhe.href) rolarPara("simulador"); else setModalAberto(true); }} className="w-full mt-7 py-3.5 bg-brand-accent text-gray-900 font-bold rounded-xl cursor-pointer">{produtoDetalhe.acao}</button>
          </article>
        </div>
      )}

      {buscaAberta && (
        <div className="fixed inset-0 z-[65] bg-slate-900/70 backdrop-blur-sm flex items-start justify-center p-4 pt-20" role="dialog" aria-modal="true" aria-label="Busca rápida" onClick={(e) => e.target === e.currentTarget && setBuscaAberta(false)}>
          <div className="bg-white rounded-3xl w-[calc(100vw-2rem)] max-w-xl p-5 shadow-2xl">
            <label htmlFor="busca-rapida" className="font-bold text-lg">O que tu procura?</label>
            <input id="busca-rapida" autoFocus value={termoBusca} onChange={(e) => setTermoBusca(e.target.value)} placeholder="Pix, tarifas, vagas, segurança..." className="w-full mt-3 p-4 border border-gray-300 rounded-2xl focus:ring-2 focus:ring-brand-accent outline-none" />
            <div className="mt-4 space-y-2 max-h-80 overflow-y-auto">
              {resultadosBusca.map(([rotulo, executar]) => (
                <button key={rotulo} type="button" onClick={() => { setBuscaAberta(false); setTermoBusca(""); executar(); }} className="w-full text-left p-4 rounded-2xl bg-gray-50 border border-gray-200 font-semibold hover:border-brand-accent transition cursor-pointer">{rotulo}</button>
              ))}
              {resultadosBusca.length === 0 && (
                <p className="p-4 rounded-2xl bg-gray-50 border border-gray-200 text-gray-600">
                  Nada encontrado para “{termoBusca}”. Tenta Pix, tarifas, vagas ou segurança, com ou sem acento.
                </p>
              )}
            </div>
          </div>
        </div>
      )}

      {progresso > 12 && (
        <button type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} className="fixed bottom-4 left-4 sm:bottom-6 sm:left-6 z-50 bg-brand-dark text-white font-bold px-3.5 sm:px-4 py-3 rounded-full shadow-2xl cursor-pointer" aria-label="Voltar ao topo">
          ↑<span className="hidden sm:inline"> Topo</span>
        </button>
      )}

      <footer
        id="footer"
        className="bg-white text-gray-600 border-t border-gray-300 px-4 sm:px-16 pt-14 sm:pt-16 pb-10"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 sm:gap-12 mb-12 sm:mb-16 max-w-[1800px] mx-auto">
          <div className="space-y-4">
            <div className="text-3xl font-bold tracking-tight text-gray-900">
              Fin<span className="text-brand-accent">Nova</span>
            </div>
            <p className="text-sm font-normal leading-relaxed text-gray-600">
              FinNova Soluções Financeiras S.A.
              <br />
              CNPJ 00.000.000/0001-00
            </p>
          </div>
          {[
            [
              "Pra Você",
              [
                ["#produtos", "Conta Corrente"],
                ["#ferramentas", "Cartões e cashback"],
                ["#simulador", "Rendimento"],
                ["#tarifas", "Tarifas"],
                ["#conteudo", "Guias financeiros"],
              ],
            ],
            [
              "Para Empresas",
              [
                ["#produtos", "Conta PJ"],
                ["#ferramentas", "Pix e QR demonstrativo"],
                ["#ferramentas", "Economia em boletos"],
                ["#carreiras", "Trabalhe conosco"],
              ],
            ],
            [
              "Segurança & LGPD",
              [
                ["#seguranca", "Central de segurança"],
                ["#acessibilidade", "Privacidade e cookies"],
                ["#acessibilidade", "Acessibilidade"],
                ["#faq", "Central de Ajuda"],
              ],
            ],
          ].map(([tituloColuna, links]) => (
            <div key={tituloColuna}>
              <h3 className="text-lg font-semibold mb-6 text-gray-900">{tituloColuna}</h3>
              <ul className="space-y-3 text-base font-normal">
                {links.map(([href, rotulo]) => (
                  <li key={rotulo}>
                    <a href={href} className="hover:underline text-gray-700">
                      {rotulo}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="border-t border-gray-200 pt-8 text-center text-sm font-normal text-gray-600">
          © 2026 FinNova Soluções Financeiras. Projeto demonstrativo para portfólio.
        </div>
      </footer>
    </div>
  );
}
