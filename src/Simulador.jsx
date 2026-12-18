import { useMemo, useState } from "react";

// Simulador de rendimento do FinNova.
// Premissas demonstrativas, todas ajustáveis num lugar só:
// CDI de 10,7% ao ano e poupança de 6,17% ao ano.
// O aporte mensal entra no fim de cada mês, depois do rendimento.

const CDI_ANUAL = 0.107;
const POUPANCA_ANUAL = 0.0617;

const moeda = (valor) =>
  valor.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });

function taxaMensal(taxaAnual) {
  return Math.pow(1 + taxaAnual, 1 / 12) - 1;
}

function simular(inicial, aporte, meses, taxaAnual) {
  const taxa = taxaMensal(taxaAnual);
  const serie = [inicial];
  let saldo = inicial;
  for (let mes = 1; mes <= meses; mes += 1) {
    saldo = saldo * (1 + taxa) + aporte;
    serie.push(saldo);
  }
  return serie;
}

function aliquotaIR(meses) {
  const dias = meses * 30;
  if (dias <= 180) return 0.225;
  if (dias <= 360) return 0.2;
  if (dias <= 720) return 0.175;
  return 0.15;
}

export default function Simulador() {
  const [inicial, setInicial] = useState(10000);
  const [aporte, setAporte] = useState(500);
  const [meses, setMeses] = useState(24);
  const [percentualCDI, setPercentualCDI] = useState(100);

  const resultado = useMemo(() => {
    const serieFinNova = simular(inicial, aporte, meses, CDI_ANUAL * (percentualCDI / 100));
    const seriePoupanca = simular(inicial, aporte, meses, POUPANCA_ANUAL);
    const totalInvestido = inicial + aporte * meses;
    const brutoFinNova = serieFinNova[serieFinNova.length - 1];
    const lucroBruto = brutoFinNova - totalInvestido;
    const ir = Math.max(0, lucroBruto * aliquotaIR(meses));
    return {
      serieFinNova,
      seriePoupanca,
      totalInvestido,
      brutoFinNova,
      lucroBruto,
      ir,
      liquidoFinNova: brutoFinNova - ir,
      finalPoupanca: seriePoupanca[seriePoupanca.length - 1],
      aliquota: aliquotaIR(meses),
    };
  }, [inicial, aporte, meses, percentualCDI]);

  const maximo = Math.max(...resultado.serieFinNova, ...resultado.seriePoupanca);
  const pontos = (serie) =>
    serie
      .map((valor, indice) => {
        const x = (indice / Math.max(1, serie.length - 1)) * 560 + 20;
        const y = 190 - (valor / maximo) * 160;
        return `${x},${y}`;
      })
      .join(" ");

  const controles = [
    {
      id: "sim-inicial",
      rotulo: "Valor inicial",
      valor: inicial,
      exibicao: moeda(inicial),
      min: 0,
      max: 100000,
      step: 1000,
      aoMudar: setInicial,
    },
    {
      id: "sim-aporte",
      rotulo: "Aporte mensal",
      valor: aporte,
      exibicao: moeda(aporte),
      min: 0,
      max: 10000,
      step: 100,
      aoMudar: setAporte,
    },
    {
      id: "sim-meses",
      rotulo: "Período",
      valor: meses,
      exibicao: `${meses} meses`,
      min: 1,
      max: 120,
      step: 1,
      aoMudar: setMeses,
    },
    {
      id: "sim-cdi",
      rotulo: "Rendimento",
      valor: percentualCDI,
      exibicao: `${percentualCDI}% do CDI`,
      min: 80,
      max: 130,
      step: 5,
      aoMudar: setPercentualCDI,
    },
  ];

  return (
    <section id="simulador" className="py-16 sm:py-24 px-4 sm:px-16 bg-gray-100 scroll-mt-24">
      <div className="max-w-7xl mx-auto bg-white p-5 sm:p-12 rounded-3xl shadow-xl border border-gray-200 reveal">
        <div className="text-center mb-8 sm:mb-10 space-y-2 sm:space-y-3">
          <h2 className="text-2xl sm:text-4xl font-bold text-gray-900">
            Simulador de Rendimento
          </h2>
          <p className="text-sm sm:text-lg text-gray-600 font-normal">
            Ajuste valor, aporte, período e percentual do CDI. O gráfico e o imposto de
            renda acompanham na hora.
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          <div className="lg:col-span-2 space-y-6">
            {controles.map((controle) => (
              <div key={controle.id}>
                <div className="flex justify-between items-center mb-2 gap-4">
                  <label htmlFor={controle.id} className="font-semibold text-gray-800">
                    {controle.rotulo}
                  </label>
                  <span className="font-bold text-brand-dark whitespace-nowrap">
                    {controle.exibicao}
                  </span>
                </div>
                <input
                  type="range"
                  id={controle.id}
                  min={controle.min}
                  max={controle.max}
                  step={controle.step}
                  value={controle.valor}
                  onChange={(e) => controle.aoMudar(Number(e.target.value))}
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-brand-accent focus:outline-none"
                />
              </div>
            ))}

            <dl className="bg-gray-50 border border-gray-200 rounded-2xl p-5 space-y-2 text-sm">
              <div className="flex justify-between">
                <dt className="text-gray-500">Total investido</dt>
                <dd className="font-semibold">{moeda(resultado.totalInvestido)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">Rendimento bruto</dt>
                <dd className="font-semibold text-green-700">
                  + {moeda(resultado.lucroBruto)}
                </dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-gray-500">
                  IR estimado ({(resultado.aliquota * 100).toLocaleString("pt-BR")}%)
                </dt>
                <dd className="font-semibold text-red-600">- {moeda(resultado.ir)}</dd>
              </div>
            </dl>
          </div>

          <div className="lg:col-span-3 space-y-6">
            <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 sm:p-6">
              <div className="flex flex-wrap gap-4 text-xs sm:text-sm font-medium mb-3">
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-1.5 rounded bg-brand-accent inline-block" />
                  FinNova
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="w-4 h-1.5 rounded bg-gray-400 inline-block" />
                  Poupança
                </span>
              </div>
              <svg
                viewBox="0 0 600 210"
                role="img"
                aria-label={`Gráfico de evolução em ${meses} meses: FinNova termina em ${moeda(resultado.liquidoFinNova)} líquidos e a poupança em ${moeda(resultado.finalPoupanca)}.`}
                className="w-full h-auto"
              >
                {[30, 80, 130, 190].map((y) => (
                  <line key={y} x1="20" x2="580" y1={y} y2={y} stroke="#e5e7eb" strokeWidth="1" />
                ))}
                <polygon
                  points={`20,190 ${pontos(resultado.serieFinNova)} 580,190`}
                  fill="#00d66c"
                  opacity="0.14"
                />
                <text x="20" y="18" fontSize="13" fill="#6b7280">
                  {moeda(maximo)}
                </text>
                <text x="20" y="205" fontSize="13" fill="#6b7280">
                  {moeda(inicial)}
                </text>
                <text x="580" y="18" textAnchor="end" fontSize="13" fontWeight="700" fill="#0f2a4a">
                  {moeda(resultado.brutoFinNova)}
                </text>
                <polyline
                  points={pontos(resultado.seriePoupanca)}
                  fill="none"
                  stroke="#9ca3af"
                  strokeWidth="3"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
                <polyline
                  points={pontos(resultado.serieFinNova)}
                  fill="none"
                  stroke="#00d66c"
                  strokeWidth="4"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                />
              </svg>
              <div className="flex justify-between text-xs text-gray-500">
                <span>Hoje</span>
                <span>{meses} meses</span>
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div className="bg-brand-accent/10 p-5 sm:p-6 rounded-2xl border border-brand-accent/30 text-center">
                <p className="text-xs sm:text-sm font-semibold text-gray-700 uppercase">
                  FinNova líquido de IR
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-brand-dark mt-2">
                  {moeda(resultado.liquidoFinNova)}
                </p>
                <p className="text-xs text-green-700 mt-1">
                  + {moeda(resultado.liquidoFinNova - resultado.totalInvestido)} depois do
                  imposto
                </p>
              </div>
              <div className="bg-gray-50 p-5 sm:p-6 rounded-2xl border border-gray-200 text-center">
                <p className="text-xs sm:text-sm font-semibold text-gray-500 uppercase">
                  Poupança tradicional
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-gray-600 mt-2">
                  {moeda(resultado.finalPoupanca)}
                </p>
                <p className="text-xs text-gray-500 mt-1">
                  Diferença de {moeda(resultado.liquidoFinNova - resultado.finalPoupanca)} a
                  favor da FinNova
                </p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-xs text-gray-500 mt-8">
          Simulação demonstrativa com CDI de 10,7% ao ano e poupança de 6,17% ao ano.
          Rentabilidade passada não garante rentabilidade futura.
        </p>
      </div>
    </section>
  );
}
