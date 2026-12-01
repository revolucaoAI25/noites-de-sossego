import Image from 'next/image';
import { Check } from 'lucide-react';
import { capas } from '@/config/oferta';
import { Estrela } from './Marca';

type Tipo = keyof typeof capas;

const NOME: Record<Tipo, { sup: string; t: string; fundo: string }> = {
  protocolo: { sup: 'Noites de Sossego', t: 'Protocolo Berço em 7 Noites', fundo: 'from-creme to-lavanda-claro' },
  diario: { sup: 'Bônus', t: 'Diário das 7 Noites', fundo: 'from-lavanda-bg to-lavanda-claro' },
  checklist: { sup: 'Bônus', t: 'Checklist do Quarto Perfeito', fundo: 'from-salvia-bg to-salvia-claro' },
  mapa: { sup: 'Bônus', t: 'Mapa do Sono por Idade', fundo: 'from-creme to-[#F3E3C4]' },
};

/**
 * Livro digital: a capa é uma imagem (config `capas`) e o site faz o mockup (lombada, brilho e sombra).
 * Sem imagem, mostra a capa em branco com o nome do material.
 */
export function Capa({ tipo, className = '', prioridade = false }: { tipo: Tipo; className?: string; prioridade?: boolean }) {
  const src = capas[tipo];
  const n = NOME[tipo];
  return (
    <div className={`relative aspect-[3/4] overflow-hidden rounded-[3px_10px_10px_3px] bg-gradient-to-br ${n.fundo} shadow-livro ring-1 ring-noturno/10 ${className}`} style={{ containerType: 'inline-size' }}>
      {src ? (
        <Image src={src} alt={n.t} fill sizes="(max-width: 520px) 45vw, 220px" className="object-cover" priority={prioridade} />
      ) : (
        <div className="absolute inset-0 flex flex-col items-center justify-center px-[12%] text-center">
          <Estrela className="h-[9cqw] min-h-[8px] w-auto opacity-70" cor="#8E86C8" />
          <p className="mt-[7%] font-display text-[clamp(5px,4.2cqw,11px)] font-extrabold uppercase tracking-[.16em] text-noturno/45">{n.sup}</p>
          <p className="mt-[4%] font-display text-[clamp(8px,8cqw,30px)] font-black leading-[1.08] tracking-[-.01em] text-noturno">{n.t}</p>
        </div>
      )}
      {/* lombada (só na capa vazia: a arte gerada já traz a dela) + brilho do mockup */}
      {!src && (
        <>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-[6%] bg-gradient-to-r from-noturno/30 via-noturno/10 to-transparent" />
          <div className="pointer-events-none absolute inset-y-0 left-[6%] w-px bg-white/40" />
        </>
      )}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/15 via-transparent to-noturno/10" />
    </div>
  );
}

export const CapaProtocolo = (p: { className?: string; prioridade?: boolean }) => <Capa tipo="protocolo" {...p} />;
export const CapaBonus = ({ tipo, className }: { tipo: Exclude<Tipo, 'protocolo'>; className?: string }) => <Capa tipo={tipo} className={className} />;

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
                <span className={`grid h-3.5 w-3.5 shrink-0 place-items-center rounded-[4px] text-white ${i < 3 ? 'bg-sereno' : 'border border-noturno/25 bg-white'}`}>{i < 3 && <Check size={9} strokeWidth={4} />}</span>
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
      <div className="absolute inset-x-[8%] bottom-[2%] h-[16%] rounded-[50%] bg-noturno/15 blur-xl" />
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
        <CapaProtocolo prioridade />
      </div>
    </div>
  );
}
