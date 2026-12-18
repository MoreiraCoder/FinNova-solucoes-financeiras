import { useEffect, useState } from "react";

// Cadastro em etapas do FinNova.
// Demonstração de portfólio: nada é enviado, guardado ou validado num servidor.
// Não use dados reais aqui. Quando a API em Go existir, a etapa final
// vira um POST e as validações se repetem no back-end.

const etapas = ["Seus dados", "Conta", "Revisão"];

function somenteDigitos(texto) {
  return texto.replace(/\D/g, "");
}

function mascaraTelefone(texto) {
  const d = somenteDigitos(texto).slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 7) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function mascaraDocumento(texto) {
  const d = somenteDigitos(texto).slice(0, 14);
  if (d.length <= 11) {
    return d
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }
  return d
    .replace(/(\d{2})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1.$2")
    .replace(/(\d{3})(\d)/, "$1/$2")
    .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
}

export default function CadastroModal({ aberto, aoFechar, aoEntrarDemo }) {
  const [etapa, setEtapa] = useState(0);
  const [concluido, setConcluido] = useState(false);
  const [erro, setErro] = useState("");
  const [aceitou, setAceitou] = useState(false);
  const [dados, setDados] = useState({
    nome: "",
    email: "",
    celular: "",
    documento: "",
    tipoConta: "Pessoa física",
    objetivo: "Conta do dia a dia",
  });

  useEffect(() => {
    if (!aberto) return;
    const aoTeclar = (e) => {
      if (e.key === "Escape") aoFechar();
    };
    window.addEventListener("keydown", aoTeclar);
    return () => window.removeEventListener("keydown", aoTeclar);
  }, [aberto, aoFechar]);

  if (!aberto) return null;

  function atualizar(campo, valor) {
    setDados((atuais) => ({ ...atuais, [campo]: valor }));
    setErro("");
  }

  function validarEtapa() {
    if (etapa === 0) {
      if (dados.nome.trim().split(/\s+/).length < 2) return "Informe nome e sobrenome.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(dados.email.trim()))
        return "Informe um e-mail válido.";
      if (somenteDigitos(dados.celular).length < 10)
        return "Informe um celular com DDD.";
    }
    if (etapa === 1) {
      const digitos = somenteDigitos(dados.documento).length;
      if (digitos !== 11 && digitos !== 14)
        return "Informe um CPF com 11 dígitos ou CNPJ com 14.";
    }
    if (etapa === 2 && !aceitou) {
      return "Confirme que entendeu que esta é uma demonstração.";
    }
    return "";
  }

  function avancar(e) {
    e.preventDefault();
    const problema = validarEtapa();
    if (problema) {
      setErro(problema);
      return;
    }
    if (etapa < 2) {
      setEtapa((atual) => atual + 1);
    } else {
      setConcluido(true);
    }
  }

  function reiniciar() {
    setEtapa(0);
    setConcluido(false);
    setErro("");
    setAceitou(false);
    setDados({
      nome: "",
      email: "",
      celular: "",
      documento: "",
      tipoConta: "Pessoa física",
      objetivo: "Conta do dia a dia",
    });
  }

  const campoClasse =
    "w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-brand-accent outline-none text-sm text-gray-800";
  const rotuloClasse =
    "block text-xs font-semibold text-gray-600 uppercase tracking-wider mb-1";

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="cadastro-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) aoFechar();
      }}
      className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm z-50 flex items-center justify-center p-3 sm:p-4 overflow-x-hidden"
    >
      <div className="bg-white rounded-2xl w-[calc(100vw-1.5rem)] max-w-md p-5 sm:p-8 shadow-2xl relative max-h-[92dvh] overflow-y-auto overflow-x-hidden">
        <button
          type="button"
          aria-label="Fechar janela de cadastro"
          onClick={aoFechar}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-700 text-2xl p-2 rounded-lg cursor-pointer"
        >
          ×
        </button>

        {concluido ? (
          <div className="text-center space-y-4 py-4">
            <div className="w-16 h-16 mx-auto rounded-full bg-brand-accent/20 text-brand-dark flex items-center justify-center text-3xl">
              ✓
            </div>
            <div>
              <h2 id="cadastro-title" className="text-2xl font-bold text-gray-900">
                Cadastro demonstrativo concluído
              </h2>
              <p className="text-sm text-gray-600 mt-2">
                Nenhum dado foi enviado ou guardado. Quer ver como a conta funciona por
                dentro?
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                reiniciar();
                aoEntrarDemo();
              }}
              className="w-full py-3.5 bg-brand-accent text-gray-900 font-semibold rounded-lg hover:brightness-95 transition cursor-pointer"
            >
              Entrar na conta demo
            </button>
            <button
              type="button"
              onClick={() => {
                reiniciar();
                aoFechar();
              }}
              className="w-full py-3 border border-gray-300 font-semibold rounded-lg hover:bg-gray-50 transition cursor-pointer"
            >
              Voltar para a página
            </button>
          </div>
        ) : (
          <>
            <div className="mb-6 pr-8">
              <h2 id="cadastro-title" className="text-2xl font-bold text-gray-900">
                Abra sua conta FinNova
              </h2>
              <p className="text-sm text-gray-600 mt-1">
                Etapa {etapa + 1} de 3: {etapas[etapa]}. Demonstração, não use dados reais.
              </p>
            </div>

            <ol className="flex gap-2 mb-6" aria-label="Progresso do cadastro">
              {etapas.map((nome, indice) => (
                <li key={nome} className="flex-1">
                  <div
                    className={`h-2 rounded-full transition ${
                      indice <= etapa ? "bg-brand-accent" : "bg-gray-200"
                    }`}
                  />
                  <span
                    className={`block text-[11px] mt-1 font-medium ${
                      indice === etapa ? "text-brand-dark" : "text-gray-500"
                    }`}
                  >
                    {nome}
                  </span>
                </li>
              ))}
            </ol>

            {erro && (
              <p
                role="alert"
                className="mb-4 p-3 text-sm rounded-lg bg-red-50 border border-red-200 text-red-700"
              >
                {erro}
              </p>
            )}

            <form onSubmit={avancar} className="space-y-4" noValidate>
              {etapa === 0 && (
                <>
                  <div>
                    <label htmlFor="cad-nome" className={rotuloClasse}>Nome completo</label>
                    <input
                      id="cad-nome"
                      value={dados.nome}
                      onChange={(e) => atualizar("nome", e.target.value)}
                      placeholder="Digite seu nome"
                      autoComplete="name"
                      className={campoClasse}
                    />
                  </div>
                  <div>
                    <label htmlFor="cad-email" className={rotuloClasse}>E-mail</label>
                    <input
                      id="cad-email"
                      type="email"
                      value={dados.email}
                      onChange={(e) => atualizar("email", e.target.value)}
                      placeholder="seu@email.com"
                      autoComplete="email"
                      className={campoClasse}
                    />
                  </div>
                  <div>
                    <label htmlFor="cad-celular" className={rotuloClasse}>
                      Celular / WhatsApp
                    </label>
                    <input
                      id="cad-celular"
                      type="tel"
                      value={dados.celular}
                      onChange={(e) => atualizar("celular", mascaraTelefone(e.target.value))}
                      placeholder="(86) 99999-9999"
                      autoComplete="tel"
                      className={campoClasse}
                    />
                  </div>
                </>
              )}

              {etapa === 1 && (
                <>
                  <div>
                    <label htmlFor="cad-documento" className={rotuloClasse}>
                      CPF ou CNPJ fictício
                    </label>
                    <input
                      id="cad-documento"
                      value={dados.documento}
                      onChange={(e) =>
                        atualizar("documento", mascaraDocumento(e.target.value))
                      }
                      placeholder="000.000.000-00"
                      inputMode="numeric"
                      className={campoClasse}
                    />
                    <p className="text-xs text-gray-500 mt-1">
                      Use números inventados. A máscara formata enquanto tu digita.
                    </p>
                  </div>
                  <div>
                    <span className={rotuloClasse}>Tipo de conta</span>
                    <div className="grid grid-cols-2 gap-2">
                      {["Pessoa física", "Pessoa jurídica"].map((tipo) => (
                        <button
                          key={tipo}
                          type="button"
                          aria-pressed={dados.tipoConta === tipo}
                          onClick={() => atualizar("tipoConta", tipo)}
                          className={`py-3 px-2 rounded-lg border text-sm font-semibold transition cursor-pointer ${
                            dados.tipoConta === tipo
                              ? "border-brand-accent bg-brand-accent/10 text-brand-dark"
                              : "border-gray-300 text-gray-700 hover:bg-gray-50"
                          }`}
                        >
                          {tipo}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label htmlFor="cad-objetivo" className={rotuloClasse}>
                      Objetivo principal
                    </label>
                    <select
                      id="cad-objetivo"
                      value={dados.objetivo}
                      onChange={(e) => atualizar("objetivo", e.target.value)}
                      className={campoClasse}
                    >
                      <option>Conta do dia a dia</option>
                      <option>Guardar e investir</option>
                      <option>Receber pagamentos da empresa</option>
                      <option>Cartão sem anuidade</option>
                    </select>
                  </div>
                </>
              )}

              {etapa === 2 && (
                <>
                  <dl className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-3 text-sm">
                    {[
                      ["Nome", dados.nome],
                      ["E-mail", dados.email],
                      ["Celular", dados.celular],
                      ["Documento", dados.documento],
                      ["Tipo de conta", dados.tipoConta],
                      ["Objetivo", dados.objetivo],
                    ].map(([rotulo, valor]) => (
                      <div key={rotulo} className="flex justify-between gap-4">
                        <dt className="text-gray-500">{rotulo}</dt>
                        <dd className="font-semibold text-right break-all">{valor}</dd>
                      </div>
                    ))}
                  </dl>
                  <label className="flex items-start gap-3 text-sm text-gray-700 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={aceitou}
                      onChange={(e) => {
                        setAceitou(e.target.checked);
                        setErro("");
                      }}
                      className="mt-1 accent-brand-accent w-4 h-4"
                    />
                    <span>
                      Entendi que o FinNova é um projeto demonstrativo e que nenhum dado será
                      enviado ou guardado.
                    </span>
                  </label>
                </>
              )}

              <div className="grid grid-cols-[auto_1fr] gap-3 pt-2">
                <button
                  type="button"
                  disabled={etapa === 0}
                  onClick={() => {
                    setErro("");
                    setEtapa((atual) => Math.max(0, atual - 1));
                  }}
                  className="px-5 py-3.5 border border-gray-300 font-semibold rounded-lg transition enabled:hover:bg-gray-50 disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                >
                  Voltar
                </button>
                <button
                  type="submit"
                  className="py-3.5 bg-brand-accent text-gray-900 font-semibold rounded-lg hover:brightness-95 transition shadow-md cursor-pointer"
                >
                  {etapa === 2 ? "Concluir cadastro demo" : "Continuar"}
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
