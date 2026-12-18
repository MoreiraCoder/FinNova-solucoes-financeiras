import { useMemo, useState } from "react";

// Dashboard demonstrativo do FinNova.
// Tudo aqui é dado fictício guardado em estado local do React:
// nenhum Pix é enviado, nenhum dado sai do navegador.
// Quando a API em Go + PostgreSQL existir, os arrays abaixo
// viram respostas da API e as funções de ação viram chamadas HTTP.

const moeda = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

const transacoesIniciais = [
  { id: 1, descricao: "Salário mensal", categoria: "Receita", data: "Hoje, 08:12", valor: 4850 },
  { id: 2, descricao: "Pix enviado para Ana Paula", categoria: "Pix", data: "Hoje, 07:40", valor: -180 },
  { id: 3, descricao: "Mercado Central", categoria: "Cartão", data: "Ontem, 19:23", valor: -342.67 },
  { id: 4, descricao: "Rendimento automático", categoria: "Investimento", data: "Ontem, 06:00", valor: 18.42 },
  { id: 5, descricao: "Conta de energia", categoria: "Boleto", data: "Segunda, 10:05", valor: -214.9 },
  { id: 6, descricao: "Pix recebido de Carlos M.", categoria: "Pix", data: "Domingo, 16:48", valor: 650 },
  { id: 7, descricao: "Assinatura streaming", categoria: "Cartão", data: "Sábado, 12:30", valor: -39.9 },
  { id: 8, descricao: "Transferência para reserva", categoria: "Investimento", data: "Sexta, 09:15", valor: -500 },
];

const notificacoesIniciais = [
  { id: 1, titulo: "Pix recebido", texto: "Carlos M. te enviou R$ 650,00.", lida: false },
  { id: 2, titulo: "Rendimento creditado", texto: "Seu saldo rendeu R$ 18,42 ontem.", lida: false },
  { id: 3, titulo: "Fatura fechando", texto: "A fatura do cartão fecha em 3 dias.", lida: true },
];

const abas = [
  ["visao", "Visão geral"],
  ["extrato", "Extrato"],
  ["pix", "Pix"],
  ["cartao", "Cartão"],
  ["investimentos", "Investimentos"],
];

export default function Dashboard({ aoSair }) {
  const [aba, setAba] = useState("visao");
  const [saldo, setSaldo] = useState(12480.35);
  const [saldoVisivel, setSaldoVisivel] = useState(true);
  const [transacoes, setTransacoes] = useState(transacoesIniciais);
  const [notificacoes, setNotificacoes] = useState(notificacoesIniciais);
  const [avisosAbertos, setAvisosAbertos] = useState(false);
  const [toast, setToast] = useState("");

  // Pix
  const [pixChave, setPixChave] = useState("");
  const [pixNome, setPixNome] = useState("");
  const [pixValor, setPixValor] = useState("");
  const [pixEtapa, setPixEtapa] = useState("formulario"); // formulario | confirmar | sucesso
  const [pixErro, setPixErro] = useState("");

  // Extrato
  const [busca, setBusca] = useState("");
  const [filtro, setFiltro] = useState("Todas");

  // Cartão
  const [cartaoBloqueado, setCartaoBloqueado] = useState(false);
  const [numeroVisivel, setNumeroVisivel] = useState(false);
  const [limite, setLimite] = useState(6000);
  const faturaAtual = 1284.57;

  // Investimentos
  const [investido, setInvestido] = useState(8500);
  const [aporte, setAporte] = useState("");
  const [investErro, setInvestErro] = useState("");

  const naoLidas = notificacoes.filter((n) => !n.lida).length;

  const transacoesFiltradas = useMemo(
    () =>
      transacoes.filter((t) => {
        const combinaBusca = t.descricao.toLowerCase().includes(busca.toLowerCase());
        const combinaFiltro =
          filtro === "Todas" ||
          (filtro === "Entradas" && t.valor > 0) ||
          (filtro === "Saídas" && t.valor < 0) ||
          t.categoria === filtro;
        return combinaBusca && combinaFiltro;
      }),
    [transacoes, busca, filtro],
  );

  const entradasMes = transacoes
    .filter((t) => t.valor > 0)
    .reduce((soma, t) => soma + t.valor, 0);
  const saidasMes = transacoes
    .filter((t) => t.valor < 0)
    .reduce((soma, t) => soma + Math.abs(t.valor), 0);

  function avisar(texto) {
    setToast(texto);
    window.setTimeout(() => setToast(""), 4000);
  }

  function registrarTransacao(descricao, categoria, valor) {
    setTransacoes((atuais) => [
      { id: Date.now(), descricao, categoria, data: "Agora", valor },
      ...atuais,
    ]);
  }

  function revisarPix(e) {
    e.preventDefault();
    const valor = Number(pixValor.replace(",", "."));
    if (!pixChave.trim()) return setPixErro("Informe a chave Pix de destino.");
    if (!pixNome.trim()) return setPixErro("Informe o nome de quem vai receber.");
    if (!valor || valor <= 0) return setPixErro("Informe um valor maior que zero.");
    if (valor > saldo) return setPixErro("Valor maior que o saldo disponível.");
    setPixErro("");
    setPixEtapa("confirmar");
  }

  function confirmarPix() {
    const valor = Number(pixValor.replace(",", "."));
    setSaldo((atual) => atual - valor);
    registrarTransacao(`Pix enviado para ${pixNome.trim()}`, "Pix", -valor);
    setPixEtapa("sucesso");
  }

  function novoPix() {
    setPixChave("");
    setPixNome("");
    setPixValor("");
    setPixEtapa("formulario");
  }

  function aplicarInvestimento(e) {
    e.preventDefault();
    const valor = Number(aporte.replace(",", "."));
    if (!valor || valor <= 0) return setInvestErro("Informe um valor maior que zero.");
    if (valor > saldo) return setInvestErro("Valor maior que o saldo disponível.");
    setInvestErro("");
    setSaldo((atual) => atual - valor);
    setInvestido((atual) => atual + valor);
    registrarTransacao("Aplicação em rendimento FinNova", "Investimento", -valor);
    setAporte("");
    avisar(`Aplicação de ${moeda(valor)} realizada na demonstração.`);
  }

  const campoClasse =
    "w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent outline-none text-sm text-gray-800";
  const rotuloClasse =
    "block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1";

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-800">
      <header className="bg-brand-dark text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-4 flex flex-wrap items-center gap-4 justify-between">
          <div className="text-2xl font-bold tracking-tight">
            Fin<span className="text-brand-accent">Nova</span>
            <span className="ml-3 align-middle text-[11px] font-semibold uppercase tracking-wider bg-brand-accent/20 text-brand-accent px-2 py-1 rounded-full">
              Conta demo
            </span>
          </div>

          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative">
              <button
                type="button"
                aria-expanded={avisosAbertos}
                aria-label="Notificações"
                onClick={() => setAvisosAbertos((aberto) => !aberto)}
                className="relative px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition cursor-pointer"
              >
                🔔
                {naoLidas > 0 && (
                  <span className="absolute -top-1 -right-1 bg-brand-accent text-gray-900 text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {naoLidas}
                  </span>
                )}
              </button>
              {avisosAbertos && (
                <div className="absolute right-0 mt-2 w-[calc(100vw-2rem)] max-w-80 bg-white text-gray-800 rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-50">
                  <div className="p-4 border-b border-gray-100 flex items-center justify-between">
                    <p className="font-bold text-sm">Notificações</p>
                    <button
                      type="button"
                      onClick={() =>
                        setNotificacoes((atuais) => atuais.map((n) => ({ ...n, lida: true })))
                      }
                      className="text-xs font-semibold text-brand-dark hover:underline cursor-pointer"
                    >
                      Marcar todas como lidas
                    </button>
                  </div>
                  <ul className="divide-y divide-gray-100">
                    {notificacoes.map((n) => (
                      <li key={n.id} className={`p-4 text-sm ${n.lida ? "opacity-60" : ""}`}>
                        <p className="font-semibold">{n.titulo}</p>
                        <p className="text-gray-600 mt-0.5">{n.texto}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
            <div className="hidden sm:block text-right">
              <p className="text-sm font-semibold leading-tight">Cliente FinNova</p>
              <p className="text-xs text-gray-300">Ag. 0001 • Conta 12345-6</p>
            </div>
            <button
              type="button"
              onClick={aoSair}
              className="px-4 py-2 rounded-lg border border-white/40 hover:bg-white hover:text-brand-dark transition text-sm font-semibold cursor-pointer"
            >
              Sair
            </button>
          </div>
        </div>

        <nav aria-label="Áreas da conta" className="max-w-7xl mx-auto px-4 sm:px-8 pb-4">
          <ul className="flex gap-2 overflow-x-auto scrollbar-none">
            {abas.map(([id, rotulo]) => (
              <li key={id} className="shrink-0">
                <button
                  type="button"
                  aria-current={aba === id ? "page" : undefined}
                  onClick={() => setAba(id)}
                  className={`px-4 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                    aba === id
                      ? "bg-brand-accent text-gray-900"
                      : "bg-white/10 text-white hover:bg-white/20"
                  }`}
                >
                  {rotulo}
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-8 py-6 sm:py-10 space-y-6">
        <p className="text-sm bg-brand-accent/10 border border-brand-accent/30 text-brand-dark rounded-xl px-4 py-3">
          Ambiente demonstrativo para portfólio: saldo, Pix e investimentos são fictícios e
          nada sai do seu navegador.
        </p>

        {aba === "visao" && (
          <>
            <section className="grid md:grid-cols-3 gap-4 sm:gap-6">
              <div className="md:col-span-2 bg-brand-dark text-white rounded-3xl p-5 sm:p-8 shadow-lg">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <p className="text-sm text-gray-300">Saldo disponível</p>
                    <p className="text-[28px] leading-tight sm:text-5xl font-extrabold mt-2 break-words">
                      {saldoVisivel ? moeda(saldo) : "R$ ••••••"}
                    </p>
                    <p className="text-sm text-brand-accent mt-2">
                      Rendendo 100% do CDI automaticamente
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSaldoVisivel((visivel) => !visivel)}
                    className="px-3 py-2 rounded-lg bg-white/10 hover:bg-white/20 transition text-sm cursor-pointer"
                    aria-label={saldoVisivel ? "Ocultar saldo" : "Mostrar saldo"}
                  >
                    {saldoVisivel ? "🙈 Ocultar" : "👁 Mostrar"}
                  </button>
                </div>
                <div className="flex flex-wrap gap-3 mt-8">
                  <button
                    type="button"
                    onClick={() => setAba("pix")}
                    className="px-5 py-3 bg-brand-accent text-gray-900 font-semibold rounded-lg hover:brightness-95 transition cursor-pointer"
                  >
                    Fazer Pix
                  </button>
                  <button
                    type="button"
                    onClick={() => setAba("extrato")}
                    className="px-5 py-3 bg-white/10 font-semibold rounded-lg hover:bg-white/20 transition cursor-pointer"
                  >
                    Ver extrato
                  </button>
                  <button
                    type="button"
                    onClick={() => setAba("investimentos")}
                    className="px-5 py-3 bg-white/10 font-semibold rounded-lg hover:bg-white/20 transition cursor-pointer"
                  >
                    Investir
                  </button>
                </div>
              </div>

              <div className="space-y-4 sm:space-y-6">
                <div className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200 shadow-sm">
                  <p className="text-sm text-gray-500">Entradas recentes</p>
                  <p className="text-2xl font-bold text-green-700 mt-1">+ {moeda(entradasMes)}</p>
                </div>
                <div className="bg-white rounded-3xl p-5 sm:p-6 border border-gray-200 shadow-sm">
                  <p className="text-sm text-gray-500">Saídas recentes</p>
                  <p className="text-2xl font-bold text-red-600 mt-1">- {moeda(saidasMes)}</p>
                </div>
              </div>
            </section>

            <section className="bg-white rounded-3xl border border-gray-200 shadow-sm p-5 sm:p-8">
              <div className="flex items-center justify-between gap-4 mb-4">
                <h2 className="text-xl font-bold text-gray-900">Últimas movimentações</h2>
                <button
                  type="button"
                  onClick={() => setAba("extrato")}
                  className="text-sm font-semibold text-brand-dark hover:underline cursor-pointer"
                >
                  Ver tudo
                </button>
              </div>
              <ListaTransacoes transacoes={transacoes.slice(0, 5)} />
            </section>
          </>
        )}

        {aba === "extrato" && (
          <section className="bg-white rounded-3xl border border-gray-200 shadow-sm p-5 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">Extrato</h2>
            <div className="grid sm:grid-cols-[1fr_auto] gap-3 mt-6">
              <input
                type="search"
                value={busca}
                onChange={(e) => setBusca(e.target.value)}
                placeholder="Buscar movimentação..."
                aria-label="Buscar movimentação"
                className={campoClasse}
              />
              <div className="flex gap-2 overflow-x-auto scrollbar-none">
                {["Todas", "Entradas", "Saídas", "Pix", "Cartão", "Investimento"].map((opcao) => (
                  <button
                    key={opcao}
                    type="button"
                    onClick={() => setFiltro(opcao)}
                    className={`shrink-0 px-3 py-2 rounded-full text-sm font-semibold transition cursor-pointer ${
                      filtro === opcao
                        ? "bg-brand-dark text-white"
                        : "bg-gray-100 text-gray-700 hover:bg-gray-200"
                    }`}
                  >
                    {opcao}
                  </button>
                ))}
              </div>
            </div>
            <div className="mt-6">
              {transacoesFiltradas.length ? (
                <ListaTransacoes transacoes={transacoesFiltradas} />
              ) : (
                <p className="text-gray-500 py-10 text-center">
                  Nenhuma movimentação encontrada para esse filtro.
                </p>
              )}
            </div>
          </section>
        )}

        {aba === "pix" && (
          <section className="max-w-2xl mx-auto bg-white rounded-3xl border border-gray-200 shadow-sm p-5 sm:p-8">
            <h2 className="text-2xl font-bold text-gray-900">Pix demonstrativo</h2>
            <p className="text-gray-600 mt-1">
              O fluxo inteiro funciona aqui dentro: revisar, confirmar e cair no extrato.
            </p>

            {pixEtapa === "formulario" && (
              <form onSubmit={revisarPix} className="space-y-4 mt-6">
                {pixErro && (
                  <p role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                    {pixErro}
                  </p>
                )}
                <div>
                  <label htmlFor="pix-chave" className={rotuloClasse}>Chave Pix</label>
                  <input
                    id="pix-chave"
                    value={pixChave}
                    onChange={(e) => setPixChave(e.target.value)}
                    placeholder="e-mail, telefone ou chave aleatória"
                    className={campoClasse}
                  />
                </div>
                <div>
                  <label htmlFor="pix-nome" className={rotuloClasse}>Nome de quem recebe</label>
                  <input
                    id="pix-nome"
                    value={pixNome}
                    onChange={(e) => setPixNome(e.target.value)}
                    placeholder="Nome do destinatário"
                    className={campoClasse}
                  />
                </div>
                <div>
                  <label htmlFor="pix-valor" className={rotuloClasse}>Valor (R$)</label>
                  <input
                    id="pix-valor"
                    inputMode="decimal"
                    value={pixValor}
                    onChange={(e) => setPixValor(e.target.value)}
                    placeholder="0,00"
                    className={campoClasse}
                  />
                  <p className="text-xs text-gray-500 mt-1">Saldo disponível: {moeda(saldo)}</p>
                </div>
                <button
                  type="submit"
                  className="w-full py-3.5 bg-brand-accent text-gray-900 font-semibold rounded-lg hover:brightness-95 transition cursor-pointer"
                >
                  Revisar Pix
                </button>
              </form>
            )}

            {pixEtapa === "confirmar" && (
              <div className="mt-6 space-y-4">
                <dl className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <dt className="text-gray-500">Para</dt>
                    <dd className="font-semibold text-right">{pixNome}</dd>
                  </div>
                  <div className="flex justify-between gap-4">
                    <dt className="text-gray-500">Chave</dt>
                    <dd className="font-semibold text-right break-all">{pixChave}</dd>
                  </div>
                  <div className="flex justify-between gap-4 border-t border-gray-200 pt-3">
                    <dt className="text-gray-500">Valor</dt>
                    <dd className="font-bold text-lg text-brand-dark">
                      {moeda(Number(pixValor.replace(",", ".")))}
                    </dd>
                  </div>
                </dl>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setPixEtapa("formulario")}
                    className="py-3 border border-gray-300 font-semibold rounded-lg hover:bg-gray-50 transition cursor-pointer"
                  >
                    Voltar
                  </button>
                  <button
                    type="button"
                    onClick={confirmarPix}
                    className="py-3 bg-brand-accent text-gray-900 font-semibold rounded-lg hover:brightness-95 transition cursor-pointer"
                  >
                    Confirmar Pix
                  </button>
                </div>
              </div>
            )}

            {pixEtapa === "sucesso" && (
              <div className="mt-6 text-center space-y-4">
                <div className="w-16 h-16 mx-auto rounded-full bg-brand-accent/20 text-brand-dark flex items-center justify-center text-3xl">
                  ✓
                </div>
                <div>
                  <p className="text-xl font-bold text-gray-900">Pix enviado na demonstração</p>
                  <p className="text-gray-600 mt-1">
                    {moeda(Number(pixValor.replace(",", ".")))} para {pixNome}. O saldo e o
                    extrato já foram atualizados.
                  </p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={novoPix}
                    className="py-3 border border-gray-300 font-semibold rounded-lg hover:bg-gray-50 transition cursor-pointer"
                  >
                    Novo Pix
                  </button>
                  <button
                    type="button"
                    onClick={() => setAba("extrato")}
                    className="py-3 bg-brand-dark text-white font-semibold rounded-lg hover:bg-slate-800 transition cursor-pointer"
                  >
                    Ver no extrato
                  </button>
                </div>
              </div>
            )}
          </section>
        )}

        {aba === "cartao" && (
          <section className="grid lg:grid-cols-2 gap-6 items-start">
            <div
              className={`rounded-3xl p-5 sm:p-8 text-white shadow-lg transition ${
                cartaoBloqueado ? "bg-slate-500" : "bg-brand-dark"
              }`}
            >
              <div className="flex justify-between items-start">
                <p className="text-2xl font-bold">
                  Fin<span className="text-brand-accent">Nova</span>
                </p>
                <span className="text-xs font-semibold uppercase tracking-wider bg-white/15 px-2 py-1 rounded-full">
                  {cartaoBloqueado ? "Bloqueado" : "Virtual ativo"}
                </span>
              </div>
              <p className="text-xl sm:text-2xl tracking-[0.18em] mt-12 font-semibold">
                {numeroVisivel ? "5312 7845 9021 4477" : "•••• •••• •••• 4477"}
              </p>
              <div className="flex justify-between gap-4 mt-8 text-sm">
                <div>
                  <p className="text-gray-300 text-xs uppercase">Titular</p>
                  <p className="font-semibold">CLIENTE FINNOVA</p>
                </div>
                <div>
                  <p className="text-gray-300 text-xs uppercase">Validade</p>
                  <p className="font-semibold">12/30</p>
                </div>
                <div>
                  <p className="text-gray-300 text-xs uppercase">CVV</p>
                  <p className="font-semibold">{numeroVisivel ? "318" : "•••"}</p>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-gray-200 shadow-sm p-5 sm:p-8 space-y-6">
              <div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Fatura atual</span>
                  <strong>{moeda(faturaAtual)}</strong>
                </div>
                <div className="flex justify-between text-sm mt-1">
                  <span className="text-gray-500">Limite total</span>
                  <strong>{moeda(limite)}</strong>
                </div>
                <div className="h-3 bg-gray-200 rounded-full mt-3 overflow-hidden">
                  <div
                    className="h-full bg-brand-accent rounded-full transition-all"
                    style={{ width: `${Math.min(100, (faturaAtual / limite) * 100)}%` }}
                  />
                </div>
                <p className="text-xs text-gray-500 mt-2">
                  Disponível: {moeda(Math.max(0, limite - faturaAtual))}
                </p>
              </div>

              <div>
                <label htmlFor="limite-cartao" className={rotuloClasse}>
                  Ajustar limite
                </label>
                <input
                  id="limite-cartao"
                  type="range"
                  min="1500"
                  max="15000"
                  step="500"
                  value={limite}
                  onChange={(e) => setLimite(Number(e.target.value))}
                  className="w-full accent-brand-accent cursor-pointer"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>R$ 1.500</span>
                  <span>R$ 15.000</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setNumeroVisivel((visivel) => !visivel)}
                  className="py-3 border border-gray-300 font-semibold rounded-lg hover:bg-gray-50 transition cursor-pointer"
                >
                  {numeroVisivel ? "Ocultar dados" : "Mostrar dados"}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCartaoBloqueado((bloqueado) => !bloqueado);
                    avisar(
                      cartaoBloqueado
                        ? "Cartão virtual desbloqueado na demonstração."
                        : "Cartão virtual bloqueado na demonstração.",
                    );
                  }}
                  className={`py-3 font-semibold rounded-lg transition cursor-pointer ${
                    cartaoBloqueado
                      ? "bg-brand-accent text-gray-900 hover:brightness-95"
                      : "bg-red-50 text-red-700 border border-red-200 hover:bg-red-100"
                  }`}
                >
                  {cartaoBloqueado ? "Desbloquear" : "Bloquear cartão"}
                </button>
              </div>
            </div>
          </section>
        )}

        {aba === "investimentos" && (
          <section className="grid lg:grid-cols-5 gap-6 items-start">
            <div className="lg:col-span-3 bg-white rounded-3xl border border-gray-200 shadow-sm p-5 sm:p-8">
              <p className="text-sm text-gray-500">Total investido</p>
              <p className="text-3xl sm:text-4xl font-extrabold text-brand-dark mt-1 break-words">{moeda(investido)}</p>
              <p className="text-sm text-green-700 mt-2">
                + {moeda(investido * 0.0089)} nos últimos 30 dias (demonstração)
              </p>

              <div className="space-y-5 mt-8">
                {[
                  ["Rendimento FinNova • 100% do CDI", 70, "bg-brand-accent"],
                  ["Reserva de emergência", 20, "bg-brand-dark"],
                  ["Tesouro Selic", 10, "bg-brand-light"],
                ].map(([nome, percentual, cor]) => (
                  <div key={nome}>
                    <div className="flex justify-between gap-4 text-sm">
                      <span className="font-medium">{nome}</span>
                      <strong>{percentual}%</strong>
                    </div>
                    <div className="h-3 bg-gray-200 rounded-full mt-2 overflow-hidden">
                      <div className={`h-full rounded-full ${cor}`} style={{ width: `${percentual}%` }} />
                    </div>
                    <p className="text-xs text-gray-500 mt-1">
                      {moeda((investido * percentual) / 100)}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <form
              onSubmit={aplicarInvestimento}
              className="lg:col-span-2 bg-white rounded-3xl border border-gray-200 shadow-sm p-5 sm:p-8 space-y-4"
            >
              <h2 className="text-xl font-bold text-gray-900">Nova aplicação</h2>
              {investErro && (
                <p role="alert" className="p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm">
                  {investErro}
                </p>
              )}
              <div>
                <label htmlFor="aporte" className={rotuloClasse}>Valor (R$)</label>
                <input
                  id="aporte"
                  inputMode="decimal"
                  value={aporte}
                  onChange={(e) => setAporte(e.target.value)}
                  placeholder="0,00"
                  className={campoClasse}
                />
                <p className="text-xs text-gray-500 mt-1">Saldo disponível: {moeda(saldo)}</p>
              </div>
              <button
                type="submit"
                className="w-full py-3.5 bg-brand-accent text-gray-900 font-semibold rounded-lg hover:brightness-95 transition cursor-pointer"
              >
                Aplicar agora
              </button>
              <p className="text-xs text-gray-500">
                Liquidez diária e cobertura do FGC na narrativa do produto. Valores fictícios.
              </p>
            </form>
          </section>
        )}
      </main>

      {toast && (
        <div
          role="status"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 bg-brand-dark text-white text-sm font-medium px-5 py-3 rounded-full shadow-2xl max-w-[92vw] text-center"
        >
          {toast}
        </div>
      )}
    </div>
  );
}

function ListaTransacoes({ transacoes }) {
  return (
    <ul className="divide-y divide-gray-100">
      {transacoes.map((t) => (
        <li key={t.id} className="py-4 flex items-center gap-4">
          <span
            aria-hidden="true"
            className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center font-bold ${
              t.valor > 0
                ? "bg-brand-accent/20 text-brand-dark"
                : "bg-gray-100 text-gray-600"
            }`}
          >
            {t.valor > 0 ? "↓" : "↑"}
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-semibold text-gray-900 truncate">{t.descricao}</p>
            <p className="text-xs text-gray-500">
              {t.categoria} • {t.data}
            </p>
          </div>
          <p className={`font-bold whitespace-nowrap ${t.valor > 0 ? "text-green-700" : "text-gray-800"}`}>
            {t.valor > 0 ? "+ " : "- "}
            {moeda(Math.abs(t.valor))}
          </p>
        </li>
      ))}
    </ul>
  );
}
