/** Faixa que passa sozinha em loop (CSS puro). Os itens são duplicados para o loop não ter emenda. */
export function Carrossel({ itens, duracao = 50, rotulo }: { itens: React.ReactNode[]; duracao?: number; rotulo?: string }) {
  return (
    <div className="carrossel" aria-label={rotulo}>
      <div className="carrossel-trilho" style={{ ['--dur' as string]: `${duracao}s` }}>
        {itens.map((n, i) => (
          <div key={`a${i}`} className="shrink-0">
            {n}
          </div>
        ))}
        {itens.map((n, i) => (
          <div key={`b${i}`} className="shrink-0" aria-hidden>
            {n}
          </div>
        ))}
      </div>
    </div>
  );
}
