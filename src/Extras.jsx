import { useEffect, useMemo, useState } from "react";

// Seções extras do FinNova: tudo clicável, tudo demonstrativo.
// Nenhum dado sai do navegador. Preferências de acessibilidade e cookies
// ficam só no localStorage, sem informação pessoal.

const moeda = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function TituloSecao({ titulo, texto }) {
  return (
    <div className="text-center mb-10 sm:mb-14 space-y-3">
      <h2 className="text-3xl sm:text-5xl font-bold text-gray-900">{titulo}</h2>
      <p className="text-base sm:text-xl text-gray-600 max-w-3xl mx-auto">{texto}</p>
    </div>
  );
}

export function ComoFunciona({ aoAbrirCadastro, aoEntrarDemo }) {
  const passos = [
    {
      id: "abrir",
      rotulo: "Abrir conta",
      titulo: "Conta aberta em minutos",
      texto: "Cadastro em etapas, validação na tela e entrada direta na conta demo para explorar sem compromisso.",
      itens: ["Sem taxa de manutenção", "Cartão virtual imediato", "Pix liberado na hora"],
      acao: "Começar cadastro",
      executar: aoAbrirCadastro,
    },
    {
      id: "pix",
      rotulo: "Fazer Pix",
      titulo: "Pix com revisão antes de confirmar",
      texto: "Chave, destinatário, valor, revisão e sucesso. O saldo e o extrato da demo mudam de verdade.",
      itens: ["Chaves ilimitadas", "Agendamento", "Comprovante na tela"],
      acao: "Testar na conta demo",
      executar: aoEntrarDemo,
    },
    {
      id: "investir",
      rotulo: "Investir",
      titulo: "Dinheiro parado trabalhando",
      texto: "Simule aporte, período e percentual do CDI, compare com a poupança e veja o IR antes de decidir.",
      itens: ["Liquidez diária", "Gráfico comparativo", "IR regressivo estimado"],
      acao: "Ir ao simulador",
      executar: () => document.getElementById("simulador")?.scrollIntoView({ behavior: "smooth" }),
    },
    {
      id: "cartao",
      rotulo: "Usar cartão",
      titulo: "Cartão sob teu controle",
      texto: "Veja número, ajuste limite, bloqueie e desbloqueie na conta demo, sem ligar para central nenhuma.",
      itens: ["Sem anuidade", "Cartão virtual", "Limite ajustável"],
      acao: "Ver ferramentas",
      executar: () => document.getElementById("ferramentas")?.scrollIntoView({ behavior: "smooth" }),
    },
  ];
  const [ativo, setAtivo] = useState(passos[0]);

  return (
    <section id="como-funciona" className="py-16 sm:py-24 px-4 sm:px-16 bg-white border-y border-gray-200 scroll-mt-24">
      <div className="max-w-[1800px] mx-auto">
        <TituloSecao titulo="Como funciona" texto="Escolhe uma etapa. Cada uma leva direto para a função funcionando, não para uma página morta." />
        <div className="grid lg:grid-cols-5 gap-6">
          <div className="lg:col-span-2 grid grid-cols-2 lg:grid-cols-1 gap-3" role="tablist" aria-label="Etapas da conta">
            {passos.map((passo, indice) => (
              <button
                key={passo.id}
                type="button"
                role="tab"
                aria-selected={ativo.id === passo.id}
                onClick={() => setAtivo(passo)}
                className={`text-left p-4 sm:p-5 rounded-2xl border transition cursor-pointer ${ativo.id === passo.id ? "bg-brand-dark text-white border-brand-dark" : "bg-gray-50 border-gray-200 hover:border-brand-accent"}`}
              >
                <span className="text-sm font-bold text-brand-accent">0{indice + 1}</span>
                <span className="block text-base sm:text-xl font-bold mt-1">{passo.rotulo}</span>
              </button>
            ))}
          </div>
          <article className="lg:col-span-3 bg-gray-50 border border-gray-200 rounded-3xl p-5 sm:p-10">
            <h3 className="text-2xl sm:text-4xl font-bold text-gray-900">{ativo.titulo}</h3>
            <p className="text-gray-600 text-base sm:text-lg mt-4 leading-relaxed">{ativo.texto}</p>
            <ul className="grid sm:grid-cols-3 gap-3 mt-8">
              {ativo.itens.map((item) => (
                <li key={item} className="bg-white border border-gray-200 rounded-2xl p-4 font-semibold text-brand-dark">✓ {item}</li>
              ))}
            </ul>
            <button type="button" onClick={ativo.executar} className="mt-8 px-6 py-3.5 bg-brand-accent text-gray-900 font-bold rounded-xl hover:brightness-95 transition cursor-pointer">
              {ativo.acao}
            </button>
          </article>
        </div>
      </div>
    </section>
  );
}

function QrDemonstrativo({ texto }) {
  const celulas = useMemo(() => {
    let semente = 0;
    for (const letra of texto) semente = (semente * 31 + letra.charCodeAt(0)) >>> 0;
    return Array.from({ length: 441 }, (_, indice) => {
      semente = (semente * 1664525 + 1013904223) >>> 0;
      const x = indice % 21;
      const y = Math.floor(indice / 21);
      const canto = (x < 7 && y < 7) || (x > 13 && y < 7) || (x < 7 && y > 13);
      if (canto) return x === 0 || x === 6 || y === 0 || y === 6 || (x >= 2 && x <= 4 && y >= 2 && y <= 4) || x === 14 || x === 20 || y === 14 || y === 20;
      return semente % 3 !== 0;
    });
  }, [texto]);
  return (
    <svg viewBox="0 0 210 210" width="176" height="176" style={{ width: 176, height: 176, maxWidth: "70vw", maxHeight: "70vw" }} className="shrink-0 bg-white p-2 rounded-2xl border border-gray-200" role="img" aria-label="QR Code demonstrativo, não pagável">
      {celulas.map((preta, indice) => preta ? <rect key={indice} x={(indice % 21) * 10} y={Math.floor(indice / 21) * 10} width="10" height="10" fill="#0f2a4a" /> : null)}
    </svg>
  );
}

export function Ferramentas() {
  const [aba, setAba] = useState("cartao");
  const [gasto, setGasto] = useState(2500);
  const [corCartao, setCorCartao] = useState("bg-brand-dark");
  const [cartaoBloqueado, setCartaoBloqueado] = useState(false);
  const [chavePix, setChavePix] = useState("demo@finnova.local");
  const [valorPix, setValorPix] = useState(150);
  const [copiado, setCopiado] = useState(false);
  const [boletos, setBoletos] = useState(80);
  const [meta, setMeta] = useState(20000);
  const [mesesMeta, setMesesMeta] = useState(18);
  const [guardado, setGuardado] = useState(3000);

  const cashback = gasto * 0.01;
  const economiaBoletos = boletos * (3.5 - 1.49);
  const aporteMeta = Math.max(0, (meta - guardado) / mesesMeta);
  const codigoPix = `FINNOVA-DEMO|${chavePix}|${valorPix.toFixed(2)}|NAO-PAGAVEL`;

  async function copiarPix() {
    try {
      await navigator.clipboard.writeText(codigoPix);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2000);
    } catch {
      setCopiado(false);
    }
  }

  const abas = [
    ["cartao", "Cartão e cashback"],
    ["pix", "QR Pix demo"],
    ["pj", "Economia PJ"],
    ["metas", "Planejador de metas"],
  ];

  return (
    <section id="ferramentas" className="py-16 sm:py-24 px-4 sm:px-16 bg-gray-100 scroll-mt-24">
      <div className="max-w-[1800px] mx-auto">
        <TituloSecao titulo="Ferramentas para mexer agora" texto="Calculadora, QR demonstrativo, economia para empresa e meta financeira. Tudo responde na hora." />
        <div className="flex gap-2 overflow-x-auto pb-3 scrollbar-none" role="tablist" aria-label="Ferramentas financeiras">
          {abas.map(([id, rotulo]) => (
            <button key={id} type="button" role="tab" aria-selected={aba === id} onClick={() => setAba(id)} className={`px-5 py-3 rounded-full font-bold whitespace-nowrap transition cursor-pointer ${aba === id ? "bg-brand-dark text-white" : "bg-white border border-gray-300 hover:border-brand-accent"}`}>
              {rotulo}
            </button>
          ))}
        </div>

        <div className="bg-white border border-gray-200 rounded-3xl shadow-xl p-5 sm:p-10 mt-4">
          {aba === "cartao" && (
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold">Quanto teu cartão devolve?</h3>
                <label htmlFor="gasto-cartao" className="flex justify-between font-semibold mt-8 mb-2"><span>Gasto mensal</span><span className="text-brand-dark">{moeda(gasto)}</span></label>
                <input id="gasto-cartao" type="range" min="0" max="20000" step="100" value={gasto} onChange={(e) => setGasto(Number(e.target.value))} className="w-full accent-brand-accent" />
                <div className="grid min-[420px]:grid-cols-2 gap-4 mt-8">
                  <div className="bg-brand-accent/10 border border-brand-accent/30 rounded-2xl p-5"><p className="text-sm text-gray-600">Cashback mensal estimado</p><p className="text-2xl font-extrabold text-brand-dark mt-1">{moeda(cashback)}</p></div>
                  <div className="bg-gray-50 border border-gray-200 rounded-2xl p-5"><p className="text-sm text-gray-600">Em 12 meses</p><p className="text-2xl font-extrabold mt-1">{moeda(cashback * 12)}</p></div>
                </div>
                <div className="flex flex-wrap gap-2 mt-6" aria-label="Cor do cartão">
                  {[["bg-brand-dark", "Marinho"], ["bg-emerald-700", "Verde"], ["bg-slate-900", "Preto"], ["bg-indigo-700", "Índigo"]].map(([classe, nome]) => (
                    <button key={classe} type="button" onClick={() => setCorCartao(classe)} className={`px-4 py-2 rounded-full border font-semibold cursor-pointer ${corCartao === classe ? "border-brand-accent bg-brand-accent/10" : "border-gray-300"}`}>{nome}</button>
                  ))}
                </div>
              </div>
              <div className={`${corCartao} text-white rounded-3xl p-6 sm:p-7 min-h-56 sm:min-h-64 flex flex-col justify-between shadow-2xl transition-colors`}>
                <div className="flex justify-between"><strong className="text-2xl">Fin<span className="text-brand-accent">Nova</span></strong><span>{cartaoBloqueado ? "Bloqueado" : "Ativo"}</span></div>
                <div><p className="tracking-[0.25em] text-lg">•••• 4821</p><p className="mt-4 font-semibold">CLIENTE FINNOVA</p></div>
                <button type="button" onClick={() => setCartaoBloqueado((atual) => !atual)} className="self-start px-5 py-2.5 bg-white text-gray-900 font-bold rounded-xl cursor-pointer">
                  {cartaoBloqueado ? "Desbloquear cartão" : "Bloquear cartão"}
                </button>
              </div>
            </div>
          )}

          {aba === "pix" && (
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div className="space-y-5">
                <h3 className="text-2xl sm:text-3xl font-bold">Gera um QR Pix demonstrativo</h3>
                <div><label htmlFor="chave-pix" className="block font-semibold mb-2">Chave fictícia</label><input id="chave-pix" value={chavePix} onChange={(e) => setChavePix(e.target.value)} className="w-full p-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-brand-accent outline-none" /></div>
                <div><label htmlFor="valor-pix" className="flex justify-between font-semibold mb-2"><span>Valor</span><span>{moeda(valorPix)}</span></label><input id="valor-pix" type="range" min="1" max="5000" step="1" value={valorPix} onChange={(e) => setValorPix(Number(e.target.value))} className="w-full accent-brand-accent" /></div>
                <button type="button" onClick={copiarPix} className="px-6 py-3.5 bg-brand-dark text-white font-bold rounded-xl cursor-pointer">{copiado ? "Código copiado" : "Copiar código demo"}</button>
                <p className="text-sm text-gray-500">QR visual de portfólio. Não é um Pix real e não deve ser pago.</p>
              </div>
              <div className="flex flex-col items-center gap-4"><QrDemonstrativo texto={codigoPix} /><code className="text-xs bg-gray-100 border border-gray-200 rounded-xl p-3 break-all max-w-full">{codigoPix}</code></div>
            </div>
          )}

          {aba === "pj" && (
            <div className="grid lg:grid-cols-2 gap-10 items-center">
              <div>
                <h3 className="text-2xl sm:text-3xl font-bold">Economia em boletos PJ</h3>
                <label htmlFor="boletos" className="flex justify-between font-semibold mt-8 mb-2"><span>Boletos por mês</span><span>{boletos}</span></label>
                <input id="boletos" type="range" min="0" max="1000" step="10" value={boletos} onChange={(e) => setBoletos(Number(e.target.value))} className="w-full accent-brand-accent" />
                <p className="text-gray-600 mt-6">Comparando tarifa tradicional fictícia de R$ 3,50 com R$ 1,49 por boleto emitido.</p>
              </div>
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="bg-brand-accent/10 border border-brand-accent/30 rounded-3xl p-6 sm:p-7"><p className="text-gray-600">Economia mensal</p><p className="text-3xl sm:text-4xl break-words font-extrabold text-brand-dark mt-2">{moeda(economiaBoletos)}</p></div>
                <div className="bg-brand-dark text-white rounded-3xl p-6 sm:p-7"><p className="text-gray-300">Economia anual</p><p className="text-3xl sm:text-4xl break-words font-extrabold text-brand-accent mt-2">{moeda(economiaBoletos * 12)}</p></div>
              </div>
            </div>
          )}

          {aba === "metas" && (
            <div>
              <h3 className="text-2xl sm:text-3xl font-bold">Planejador de meta</h3>
              <div className="grid md:grid-cols-3 gap-6 mt-8">
                {[
                  ["meta-total", "Objetivo", meta, setMeta, 1000, 200000, 1000, moeda(meta)],
                  ["meta-guardado", "Já guardado", guardado, setGuardado, 0, 100000, 500, moeda(guardado)],
                  ["meta-meses", "Prazo", mesesMeta, setMesesMeta, 1, 60, 1, `${mesesMeta} meses`],
                ].map(([id, rotulo, valor, mudar, min, max, step, exibicao]) => (
                  <div key={id}><label htmlFor={id} className="flex justify-between font-semibold mb-2"><span>{rotulo}</span><span className="text-brand-dark">{exibicao}</span></label><input id={id} type="range" min={min} max={max} step={step} value={valor} onChange={(e) => mudar(Number(e.target.value))} className="w-full accent-brand-accent" /></div>
                ))}
              </div>
              <div className="mt-8 bg-brand-dark text-white rounded-3xl p-6 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div><p className="text-gray-300">Aporte mensal necessário, sem contar rendimento</p><p className="text-3xl sm:text-4xl font-extrabold text-brand-accent mt-1 break-words">{moeda(aporteMeta)}</p></div>
                <div className="w-full sm:w-72"><div className="flex justify-between text-sm mb-2"><span>Progresso</span><span>{Math.min(100, Math.round((guardado / meta) * 100))}%</span></div><div className="h-3 bg-white/20 rounded-full overflow-hidden"><div className="h-full bg-brand-accent transition-all" style={{ width: `${Math.min(100, (guardado / meta) * 100)}%` }} /></div></div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

export function Tarifas({ aoAbrirCadastro }) {
  const [tipo, setTipo] = useState("pf");
  const linhas = tipo === "pf"
    ? [["Manutenção da conta", "Grátis", "R$ 25/mês"], ["Pix", "Ilimitado e grátis", "Grátis"], ["Cartão", "Sem anuidade", "R$ 35/mês"], ["Saques", "4 grátis/mês", "R$ 7 por saque"], ["Rendimento", "100% do CDI", "Poupança"]]
    : [["Manutenção PJ", "Grátis", "R$ 89/mês"], ["Boleto emitido", "R$ 1,49", "R$ 3,50"], ["Pix PJ", "Grátis", "R$ 4,50"], ["Maquininha", "Taxa a partir de 1,99%", "A partir de 2,99%"], ["Extrato OFX", "Grátis", "Pago em alguns planos"]];
  return (
    <section id="tarifas" className="py-16 sm:py-24 px-4 sm:px-16 bg-white scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <TituloSecao titulo="Tarifas sem letra miúda" texto="Compara pessoa física e empresa. Valores demonstrativos para mostrar a experiência completa." />
        <div className="flex justify-center gap-2 mb-8">
          {[["pf", "Pessoa física"], ["pj", "Empresa"]].map(([id, rotulo]) => (
            <button key={id} type="button" aria-pressed={tipo === id} onClick={() => setTipo(id)} className={`px-6 py-3 rounded-full font-bold cursor-pointer ${tipo === id ? "bg-brand-dark text-white" : "bg-gray-100 border border-gray-300"}`}>{rotulo}</button>
          ))}
        </div>
        <div className="overflow-x-auto rounded-3xl border border-gray-200 shadow-xl">
          <table className="w-full min-w-[560px] text-left">
            <thead className="bg-brand-dark text-white"><tr><th className="p-4 sm:p-5">Serviço</th><th className="p-5 text-brand-accent">FinNova</th><th className="p-4 sm:p-5">Banco tradicional</th></tr></thead>
            <tbody>{linhas.map(([servico, finnova, banco], indice) => <tr key={servico} className={indice % 2 ? "bg-gray-50" : "bg-white"}><th className="p-4 sm:p-5 font-semibold">{servico}</th><td className="p-4 sm:p-5 font-bold text-brand-dark">{finnova}</td><td className="p-4 sm:p-5 text-gray-600">{banco}</td></tr>)}</tbody>
          </table>
        </div>
        <div className="text-center mt-8"><button type="button" onClick={aoAbrirCadastro} className="px-7 py-3.5 bg-brand-accent text-gray-900 font-bold rounded-xl cursor-pointer">Abrir conta sem tarifa escondida</button></div>
      </div>
    </section>
  );
}

export function Seguranca() {
  const itens = [
    ["Senha forte e única", "Nunca reutilize a senha do banco em outros sites."],
    ["Biometria ativada", "Digital ou rosto para abrir o app e confirmar operações."],
    ["Alertas em tempo real", "Toda movimentação gera aviso imediato no celular."],
    ["Limite Pix ajustável", "Limite menor à noite e para chaves novas."],
    ["Cartão virtual separado", "Compra online sem expor o número do cartão físico."],
  ];
  const [marcados, setMarcados] = useState([]);
  const pontuacao = Math.round((marcados.length / itens.length) * 100);
  return (
    <section id="seguranca" className="py-16 sm:py-24 px-4 sm:px-16 bg-brand-dark text-white scroll-mt-24">
      <div className="max-w-[1800px] mx-auto grid lg:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl sm:text-5xl font-bold">Central de segurança</h2>
          <p className="text-gray-300 text-lg mt-5 leading-relaxed">Marca o que tu já faz. A pontuação mostra onde tua conta está forte e onde ainda dá para melhorar.</p>
          <div className="mt-10 bg-white/10 border border-white/15 rounded-3xl p-6 sm:p-7">
            <div className="flex justify-between font-bold"><span>Tua pontuação</span><span className="text-brand-accent text-3xl">{pontuacao}%</span></div>
            <div className="h-4 bg-white/15 rounded-full mt-4 overflow-hidden"><div className="h-full bg-brand-accent transition-all duration-500" style={{ width: `${pontuacao}%` }} /></div>
            <p className="text-gray-300 mt-4">{pontuacao === 100 ? "Conta blindada no modo demonstrativo." : "Cada item marcado fecha uma porta para golpe."}</p>
          </div>
        </div>
        <div className="space-y-3">
          {itens.map(([titulo, texto]) => {
            const marcado = marcados.includes(titulo);
            return (
              <button key={titulo} type="button" aria-pressed={marcado} onClick={() => setMarcados((atuais) => marcado ? atuais.filter((item) => item !== titulo) : [...atuais, titulo])} className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition cursor-pointer ${marcado ? "bg-brand-accent text-gray-900 border-brand-accent" : "bg-white/5 border-white/15 hover:bg-white/10"}`}>
                <span className="font-bold text-lg">{marcado ? "✓" : "○"} {titulo}</span>
                <span className={`block mt-1 ${marcado ? "text-gray-800" : "text-gray-300"}`}>{texto}</span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}

const artigos = [
  { categoria: "Investimento", titulo: "CDI sem mistério", resumo: "O que significa render 100% do CDI e por que isso importa.", texto: "CDI é a taxa que bancos usam entre si e acompanha de perto a Selic. Render 100% do CDI significa acompanhar essa taxa antes do imposto de renda. No simulador do FinNova, tu pode comparar períodos, aportes e o desconto regressivo do IR." },
  { categoria: "Segurança", titulo: "Golpe do Pix: sinais de alerta", resumo: "Pressa, segredo e chave nova formam a combinação perigosa.", texto: "Desconfie de pedido urgente, troca repentina de número e solicitação para não contar a ninguém. Confirme por outro canal, confira nome e documento antes de pagar e use limites menores para chaves novas." },
  { categoria: "Empresa", titulo: "Boleto barato não é só tarifa", resumo: "Conciliação e extrato organizado economizam horas da empresa.", texto: "Para PME, custo financeiro inclui tempo perdido conferindo pagamento. Boleto com baixa automática, extrato OFX e gestão de acessos reduzem retrabalho e deixam a contabilidade mais simples." },
  { categoria: "Cartão", titulo: "Cashback ou milhas?", resumo: "A melhor recompensa depende de como tu realmente gasta.", texto: "Cashback é direto e previsível. Milhas podem valer mais para quem viaja e sabe emitir passagem, mas exigem atenção a validade e promoções. Para a maioria, dinheiro de volta vence pela simplicidade." },
];

export function Conteudo() {
  const [categoria, setCategoria] = useState("Todos");
  const [artigo, setArtigo] = useState(null);
  const filtrados = categoria === "Todos" ? artigos : artigos.filter((item) => item.categoria === categoria);
  return (
    <section id="conteudo" className="py-16 sm:py-24 px-4 sm:px-16 bg-gray-100 scroll-mt-24">
      <div className="max-w-[1800px] mx-auto">
        <TituloSecao titulo="Aprende antes de decidir" texto="Guias curtos, filtráveis e abertos na própria página." />
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {["Todos", ...new Set(artigos.map((item) => item.categoria))].map((item) => (
            <button key={item} type="button" onClick={() => setCategoria(item)} className={`px-5 py-2.5 rounded-full font-bold cursor-pointer ${categoria === item ? "bg-brand-dark text-white" : "bg-white border border-gray-300"}`}>{item}</button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-6">
          {filtrados.map((item) => (
            <article key={item.titulo} className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-7 flex flex-col">
              <span className="text-xs font-extrabold uppercase tracking-wider text-green-700">{item.categoria}</span>
              <h3 className="text-2xl font-bold mt-3">{item.titulo}</h3>
              <p className="text-gray-600 mt-3 flex-1">{item.resumo}</p>
              <button type="button" onClick={() => setArtigo(item)} className="mt-6 self-start font-bold text-brand-dark hover:underline cursor-pointer">Ler guia →</button>
            </article>
          ))}
        </div>
      </div>
      {artigo && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="artigo-titulo" onClick={(e) => e.target === e.currentTarget && setArtigo(null)}>
          <article className="bg-white rounded-3xl w-[calc(100vw-2rem)] max-w-2xl p-6 sm:p-10 relative max-h-[92dvh] overflow-y-auto">
            <button type="button" aria-label="Fechar artigo" onClick={() => setArtigo(null)} className="absolute top-4 right-5 text-3xl cursor-pointer">×</button>
            <span className="text-xs font-extrabold uppercase tracking-wider text-green-700">{artigo.categoria}</span>
            <h3 id="artigo-titulo" className="text-3xl font-bold mt-3">{artigo.titulo}</h3>
            <p className="text-gray-700 text-lg leading-relaxed mt-5">{artigo.texto}</p>
          </article>
        </div>
      )}
    </section>
  );
}

const vagas = [
  { area: "Produto", titulo: "Product Designer", local: "Remoto", nivel: "Pleno", texto: "Desenhar fluxos bancários simples, acessíveis e testáveis." },
  { area: "Engenharia", titulo: "Desenvolvedor Front-end React", local: "Remoto", nivel: "Júnior", texto: "Construir interfaces rápidas com React, Tailwind e testes." },
  { area: "Engenharia", titulo: "Desenvolvedor Back-end Go", local: "Remoto", nivel: "Pleno", texto: "APIs financeiras, PostgreSQL e observabilidade." },
  { area: "Atendimento", titulo: "Especialista de Suporte", local: "Híbrido", nivel: "Júnior", texto: "Atendimento humano, claro e sem robô travado." },
];

export function Carreiras() {
  const [area, setArea] = useState("Todas");
  const [vaga, setVaga] = useState(null);
  const [enviado, setEnviado] = useState(false);
  const filtradas = area === "Todas" ? vagas : vagas.filter((item) => item.area === area);
  return (
    <section id="carreiras" className="py-16 sm:py-24 px-4 sm:px-16 bg-white scroll-mt-24">
      <div className="max-w-[1800px] mx-auto">
        <TituloSecao titulo="Trabalha com a gente" texto="Vagas demonstrativas com filtro por área e candidatura dentro da página." />
        <div className="flex flex-wrap justify-center gap-2 mb-8">
          {["Todas", ...new Set(vagas.map((item) => item.area))].map((item) => (
            <button key={item} type="button" onClick={() => setArea(item)} className={`px-5 py-2.5 rounded-full font-bold cursor-pointer ${area === item ? "bg-brand-dark text-white" : "bg-gray-100 border border-gray-300"}`}>{item}</button>
          ))}
        </div>
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">
          {filtradas.map((item) => (
            <article key={item.titulo} className="border border-gray-200 rounded-3xl p-6 sm:p-7 bg-gray-50 flex flex-col">
              <span className="text-xs font-extrabold uppercase tracking-wider text-green-700">{item.area}</span>
              <h3 className="text-2xl font-bold mt-3">{item.titulo}</h3>
              <p className="text-gray-600 mt-3 flex-1">{item.texto}</p>
              <p className="text-sm font-semibold mt-5">{item.local} · {item.nivel}</p>
              <button type="button" onClick={() => { setVaga(item); setEnviado(false); }} className="mt-5 py-3 bg-brand-dark text-white font-bold rounded-xl cursor-pointer">Ver vaga</button>
            </article>
          ))}
        </div>
      </div>
      {vaga && (
        <div className="fixed inset-0 z-50 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="vaga-titulo" onClick={(e) => e.target === e.currentTarget && setVaga(null)}>
          <div className="bg-white rounded-3xl w-[calc(100vw-2rem)] max-w-lg p-6 sm:p-9 relative max-h-[92dvh] overflow-y-auto">
            <button type="button" aria-label="Fechar vaga" onClick={() => setVaga(null)} className="absolute top-4 right-5 text-3xl cursor-pointer">×</button>
            <span className="text-xs font-extrabold uppercase tracking-wider text-green-700">{vaga.area} · {vaga.local} · {vaga.nivel}</span>
            <h3 id="vaga-titulo" className="text-3xl font-bold mt-3">{vaga.titulo}</h3>
            <p className="text-gray-600 mt-4">{vaga.texto}</p>
            {enviado ? (
              <p role="status" className="mt-7 bg-brand-accent/15 border border-brand-accent/40 rounded-2xl p-5 font-semibold">Candidatura demonstrativa registrada na tela. Nenhum dado foi enviado.</p>
            ) : (
              <form className="space-y-4 mt-7" onSubmit={(e) => { e.preventDefault(); setEnviado(true); }}>
                <input required placeholder="Teu nome" className="w-full p-3 border border-gray-300 rounded-xl" />
                <input required type="email" placeholder="Teu e-mail" className="w-full p-3 border border-gray-300 rounded-xl" />
                <button type="submit" className="w-full py-3.5 bg-brand-accent text-gray-900 font-bold rounded-xl cursor-pointer">Enviar candidatura demo</button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

export function Acessibilidade() {
  const [fonte, setFonte] = useState(() => Number(localStorage.getItem("finnova-fonte") || 100));
  const [contraste, setContraste] = useState(() => localStorage.getItem("finnova-contraste") === "1");
  const [movimento, setMovimento] = useState(() => localStorage.getItem("finnova-movimento") === "1");
  const [cookies, setCookies] = useState(() => localStorage.getItem("finnova-cookies") || "essenciais");

  useEffect(() => {
    document.documentElement.style.fontSize = `${fonte}%`;
    localStorage.setItem("finnova-fonte", String(fonte));
  }, [fonte]);
  useEffect(() => {
    document.body.classList.toggle("finnova-alto-contraste", contraste);
    localStorage.setItem("finnova-contraste", contraste ? "1" : "0");
  }, [contraste]);
  useEffect(() => {
    document.body.classList.toggle("finnova-reduzir-movimento", movimento);
    localStorage.setItem("finnova-movimento", movimento ? "1" : "0");
  }, [movimento]);
  useEffect(() => {
    localStorage.setItem("finnova-cookies", cookies);
  }, [cookies]);

  return (
    <section id="acessibilidade" className="py-16 sm:py-24 px-4 sm:px-16 bg-gray-100 scroll-mt-24">
      <div className="max-w-6xl mx-auto">
        <TituloSecao titulo="Acessibilidade e preferências" texto="Ajusta a página ao teu jeito. As escolhas ficam salvas neste navegador." />
        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-7">
            <h3 className="text-2xl font-bold">Tamanho do texto</h3>
            <div className="grid grid-cols-4 gap-2 mt-6">
              {[90, 100, 110, 125].map((valor) => (
                <button key={valor} type="button" aria-pressed={fonte === valor} onClick={() => setFonte(valor)} className={`px-2 sm:px-4 py-3 rounded-xl border font-bold cursor-pointer ${fonte === valor ? "bg-brand-dark text-white" : "border-gray-300"}`}>{valor}%</button>
              ))}
            </div>
          </div>
          <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-7 space-y-3">
            {[
              ["Alto contraste", contraste, setContraste],
              ["Reduzir movimento", movimento, setMovimento],
            ].map(([rotulo, valor, mudar]) => (
              <button key={rotulo} type="button" aria-pressed={valor} onClick={() => mudar((atual) => !atual)} className="w-full flex justify-between items-center p-4 rounded-2xl border border-gray-300 font-bold cursor-pointer">
                <span>{rotulo}</span><span className={valor ? "text-green-700" : "text-gray-500"}>{valor ? "Ligado" : "Desligado"}</span>
              </button>
            ))}
          </div>
          <div className="bg-white border border-gray-200 rounded-3xl p-6 sm:p-7 md:col-span-2">
            <h3 className="text-2xl font-bold">Cookies</h3>
            <p className="text-gray-600 mt-2">Escolhe o nível permitido nesta demonstração.</p>
            <div className="flex flex-wrap gap-2 mt-6">
              {[["essenciais", "Só essenciais"], ["analise", "Essenciais + análise"], ["todos", "Aceitar todos"]].map(([id, rotulo]) => (
                <button key={id} type="button" aria-pressed={cookies === id} onClick={() => setCookies(id)} className={`px-5 py-3 rounded-full border font-bold cursor-pointer ${cookies === id ? "bg-brand-dark text-white" : "border-gray-300"}`}>{rotulo}</button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
