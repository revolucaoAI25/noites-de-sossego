import { Estrela, LuaBebe } from './Marca';

/** Capa do produto principal (livro digital), desenhada em CSS para ficar nítida em qualquer tela. */
export function CapaProtocolo({ className = '' }: { className?: string }) {
  return (
    <div className={`relative aspect-[3/4] overflow-hidden rounded-[10px] bg-creme shadow-livro ring-1 ring-noturno/10 ${className}`} style={{ containerType: 'inline-size' }}>
      <div className="absolute inset-y-0 left-0 w-[7%] bg-gradient-to-r from-noturno/25 to-transparent" />
      <div className="absolute -bottom-[18%] -left-[10%] h-[52%] w-[120%] rounded-[50%] bg-lavanda/70" />
      <div className="absolute -bottom-[26%] -right-[30%] h-[46%] w-[90%] rounded-[50%] bg-salvia/70" />
      <div className="relative flex h-full flex-col items-center px-[9%] pt-[9%] text-center">
        <div className="flex items-center gap-1.5">
          <LuaBebe className="h-[10cqw] min-h-[18px] w-auto" />
          <span className="font-display text-[clamp(7px,2.6cqw,13px)] font-black leading-[.95] text-noturno">
            Noites de<br />
            <span className="text-lavanda-forte">Sossego</span>
          </span>
        </div>
        <p className="mt-[9%] font-display text-[clamp(13px,8.4cqw,40px)] font-black leading-[1.02] tracking-[-.02em] text-noturno">
          <span className="text-lavanda-forte">Protocolo</span>
          <br />
          Berço em
          <br />7 Noites
        </p>
        <p className="mt-[6%] rounded-full bg-sereno px-[7%] py-[3%] font-display text-[clamp(6px,2.4cqw,12px)] font-bold leading-tight text-white">
          Método das 3 Transições do Sono
        </p>
        <LuaBebe className="mt-auto mb-[12%] h-[30%] w-auto drop-shadow-sm" />
      </div>
    </div>
  );
}

const BONUS = {
  diario: { t: 'Diário das', d: '7 Noites', cor: 'from-lavanda-claro to-lavanda', icone: '📓' },
  checklist: { t: 'Checklist do', d: 'Quarto Perfeito', cor: 'from-salvia-claro to-salvia', icone: '✅' },
  mapa: { t: 'Mapa do Sono', d: 'por Idade', cor: 'from-ambar-claro to-[#F3D39B]', icone: '🗺️' },
  sos: { t: 'SOS Bebê', d: 'Acordou', cor: 'from-[#E9E3F7] to-lavanda', icone: '🆘' },
} as const;

export function CapaBonus({ tipo, className = '' }: { tipo: keyof typeof BONUS; className?: string }) {
  const b = BONUS[tipo];
  return (
    <div className={`relative aspect-[3/4] overflow-hidden rounded-[8px] bg-gradient-to-b ${b.cor} shadow-livro ring-1 ring-noturno/10 ${className}`} style={{ containerType: 'inline-size' }}>
      <div className="absolute inset-y-0 left-0 w-[7%] bg-gradient-to-r from-noturno/20 to-transparent" />
      <Estrela className="absolute right-[12%] top-[10%] h-[9%] w-[9%]" cor="#FFFFFF" />
      <div className="relative flex h-full flex-col items-center justify-center px-[10%] text-center">
        <span className="text-[clamp(16px,14cqw,46px)]">{b.icone}</span>
        <p className="mt-[8%] font-display text-[clamp(8px,6.4cqw,22px)] font-extrabold leading-[1.05] text-noturno">
          {b.t}
          <br />
          {b.d}
        </p>
        <p className="mt-[8%] rounded-full bg-white/80 px-[8%] py-[2.5%] font-display text-[clamp(5px,2.4cqw,10px)] font-black uppercase tracking-[.12em] text-noturno/70">Bônus</p>
      </div>
    </div>
  );
}

/** Celular com uma página do protocolo (Noite 3) aberta. */
export function CelularProtocolo({ className = '' }: { className?: string }) {
  const itens = ['Banho morno e pijama', 'Luz baixa e quarto pronto', 'Mamada antes da história', 'Música da noite (sempre a mesma)', 'No berço, ainda acordado'];
  return (
    <div className={`relative rounded-[28px] bg-noturno-escuro p-[6px] shadow-livro ${className}`}>
      <div className="overflow-hidden rounded-[23px] bg-creme">
        <div className="flex items-center justify-between bg-noturno px-3 pb-2 pt-3 text-white">
          <span className="font-display text-[10px] font-extrabold uppercase tracking-[.14em] text-lavanda">Noite 3 de 7</span>
          <span className="font-display text-[10px] font-bold text-white/70">Transição 1 · Preparar</span>
        </div>
        <div className="px-3 pb-4 pt-3">
          <p className="font-display text-[15px] font-black leading-tight text-noturno">Sequência do sono</p>
          <p className="mt-1 text-[9.5px] leading-snug text-noturno/70">Um ritual previsível avisa o corpo dele que está na hora de desligar.</p>
          <div className="mt-2.5 space-y-1.5">
            {itens.map((t, i) => (
              <div key={t} className="flex items-center gap-2 rounded-lg bg-white px-2 py-1.5 shadow-sm">
                <span className={`grid h-3.5 w-3.5 shrink-0 place-items-center rounded-[4px] text-[8px] text-white ${i < 3 ? 'bg-sereno' : 'border border-noturno/25 bg-white'}`}>{i < 3 ? '✓' : ''}</span>
                <span className="text-[9.5px] font-medium text-noturno">{t}</span>
              </div>
            ))}
          </div>
          <div className="mt-2.5 rounded-lg bg-lavanda-bg px-2 py-1.5 text-[9px] leading-snug text-noturno/80">
            <b className="text-noturno">Se ele chorar:</b> mão no peito, voz baixa, espere 1 minuto antes de pegar.
          </div>
        </div>
      </div>
    </div>
  );
}

/** Composição do produto + 3 bônus (topo da oferta). */
export function KitCompleto({ className = '' }: { className?: string }) {
  return (
    <div className={`relative mx-auto aspect-[10/7] w-full max-w-[420px] ${className}`}>
      <div className="absolute inset-x-[8%] bottom-[2%] h-[16%] rounded-[50%] bg-noturno/10 blur-xl" />
      <div className="absolute left-[3%] top-[24%] w-[24%] -rotate-[9deg]">
        <CapaBonus tipo="mapa" />
      </div>
      <div className="absolute right-[3%] top-[24%] w-[24%] rotate-[9deg]">
        <CapaBonus tipo="checklist" />
      </div>
      <div className="absolute left-[17%] top-[12%] w-[25%] -rotate-[4deg]">
        <CapaBonus tipo="diario" />
      </div>
      <div className="absolute left-1/2 top-0 w-[42%] -translate-x-1/2">
        <CapaProtocolo />
      </div>
    </div>
  );
}
