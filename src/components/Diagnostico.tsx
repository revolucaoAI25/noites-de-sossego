'use client';

import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Check, Footprints, HeartHandshake, Moon, ShieldCheck, Target } from 'lucide-react';
import { diagnosticar, type Respostas } from '@/lib/quiz';
import { CeuNoturno, IconePerfil, Logo } from './Marca';

/** Número que sobe até o valor quando aparece na tela. */
function Contador({ valor, sufixo = '' }: { valor: number; sufixo?: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [v, setV] = useState(0);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === 'undefined') {
      setV(valor);
      return;
    }
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const t0 = performance.now();
      const passo = (t: number) => {
        const p = Math.min(1, (t - t0) / 1300);
        setV(Math.round(valor * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(passo);
      };
      raf = requestAnimationFrame(passo);
    });
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [valor]);
  return (
    <span ref={ref} className="tabular-nums">
      {v.toLocaleString('pt-BR')}
      {sufixo}
    </span>
  );
}

/** Medidor semicircular: verde → amarelo → vermelho, ponteiro na posição do resultado. */
function Medidor({ pct, nivel }: { pct: number; nivel: string }) {
  const [p, setP] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setP(pct), 250);
    return () => clearTimeout(t);
  }, [pct]);
  const ang = -90 + (p / 100) * 180;
  return (
    <div className="relative mx-auto w-full max-w-[300px]">
      <svg viewBox="0 0 200 112" className="w-full">
        <defs>
          <linearGradient id="arco" x1="0" x2="1">
            <stop offset="0" stopColor="#9BB7A7" />
            <stop offset=".45" stopColor="#F0B04A" />
            <stop offset=".75" stopColor="#E8835A" />
            <stop offset="1" stopColor="#D9574F" />
          </linearGradient>
        </defs>
        <path d="M18 100a82 82 0 0 1 164 0" fill="none" stroke="#343B60" strokeOpacity=".07" strokeWidth="18" strokeLinecap="round" />
        <path d="M18 100a82 82 0 0 1 164 0" fill="none" stroke="url(#arco)" strokeWidth="18" strokeLinecap="round" />
        <g style={{ transform: `rotate(${ang}deg)`, transformOrigin: '100px 100px', transition: 'transform 1.4s cubic-bezier(.2,.8,.2,1)' }}>
          <path d="M100 30 L106 100 L94 100 Z" fill="#343B60" />
        </g>
        <circle cx="100" cy="100" r="10" fill="#343B60" />
        <circle cx="100" cy="100" r="4" fill="#FAF6EF" />
      </svg>
      <div className="mt-1 flex justify-between px-1 text-[11px] font-bold uppercase tracking-[.08em] text-noturno/45">
        <span>Tranquilo</span>
        <span>Atenção</span>
        <span className="text-alerta">Crítico</span>
      </div>
      <div className="absolute right-0 top-[18%] rounded-full bg-alerta px-2.5 py-1 font-display text-[11px] font-black uppercase tracking-[.06em] text-white shadow-md">Você está aqui</div>
      <p className="mt-3 text-center font-display text-[15px] font-extrabold text-noturno">
        Nível de sobrecarga da rotina noturna: <span className="text-alerta">{nivel}</span>
      </p>
    </div>
  );
}

/** Gráfico "hoje → em 7 noites" (projeção ilustrativa). */
function Projecao() {
  return (
    <div className="px-2 pt-3">
      <p className="font-display text-[14px] font-extrabold text-noturno">Como as próximas noites evoluem</p>
      <svg viewBox="0 0 320 150" className="mt-3 w-full">
        <defs>
          <linearGradient id="proj" x1="0" x2="1">
            <stop offset="0" stopColor="#D9574F" />
            <stop offset=".5" stopColor="#F0B04A" />
            <stop offset="1" stopColor="#537D70" />
          </linearGradient>
          <linearGradient id="projf" x1="0" x2="0" y1="0" y2="1">
            <stop offset="0" stopColor="#9BB7A7" stopOpacity=".35" />
            <stop offset="1" stopColor="#9BB7A7" stopOpacity="0" />
          </linearGradient>
        </defs>
        {[30, 60, 90, 120].map((y) => (
          <line key={y} x1="10" x2="310" y1={y} y2={y} stroke="#343B60" strokeOpacity=".07" />
        ))}
        <path d="M20 118 C 90 112, 130 80, 170 60 S 260 26, 300 22 L300 130 L20 130 Z" fill="url(#projf)" />
        <path d="M20 118 C 90 112, 130 80, 170 60 S 260 26, 300 22" fill="none" stroke="url(#proj)" strokeWidth="5" strokeLinecap="round" />
        <circle cx="20" cy="118" r="7" fill="#D9574F" stroke="#fff" strokeWidth="3" />
        <circle cx="300" cy="22" r="7" fill="#537D70" stroke="#fff" strokeWidth="3" />
        <g fontFamily="var(--font-nunito)" fontWeight="900" fontSize="11">
          <rect x="12" y="84" width="58" height="22" rx="11" fill="#D9574F" />
          <text x="41" y="99" fill="#fff" textAnchor="middle">Hoje</text>
          <rect x="230" y="34" width="80" height="22" rx="11" fill="#537D70" />
          <text x="270" y="49" fill="#fff" textAnchor="middle">Noite 7</text>
        </g>
        <g fontFamily="var(--font-inter)" fontSize="9.5" fill="#343B60" fillOpacity=".55" fontWeight="600">
          <text x="20" y="145">Preparar</text>
          <text x="135" y="145">Transferir</text>
          <text x="250" y="145">Consolidar</text>
        </g>
      </svg>
      <p className="mt-1 text-[11.5px] leading-snug text-noturno/50">Ilustração da sequência do método. O ritmo de cada bebê pode variar.</p>
    </div>
  );
}

export function Diagnostico({ resp, seguir }: { resp: Respostas; seguir: () => void }) {
  const d = diagnosticar(resp);
  const anos = d.meses >= 12;
  const tempoTxt = anos ? `${(d.meses / 12).toLocaleString('pt-BR', { maximumFractionDigits: 1 })} ano${d.meses >= 24 ? 's' : ''}` : d.meses < 1 ? 'algumas semanas' : `${Math.round(d.meses)} ${Math.round(d.meses) === 1 ? 'mês' : 'meses'}`;
  const dele = d.maior ? 'do seu filho' : 'do seu bebê';
  return (
    <div className="pb-28">
      <header className="wrap flex justify-center pt-5">
        <Logo tamanho={32} />
      </header>

      {/* 1 · Resultado */}
      <section className="wrap pt-5 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-salvia-bg px-3 py-1 text-[12.5px] font-bold text-sereno">
          <Check size={14} strokeWidth={3} /> Diagnóstico do sono concluído
        </span>
        <h1 className="mt-3 font-display text-[27px] font-black leading-[1.1] tracking-[-.02em] text-noturno">
          O sono {dele} está em nível <span className="text-alerta">{d.nivel.toLowerCase()}</span>
        </h1>
        <p className="mx-auto mt-2 max-w-[400px] text-[15px] leading-snug text-noturno/65">Veja o que está por trás disso e o plano indicado para vocês.</p>
      </section>

      <section className="wrap mt-5">
        <div className="cartao overflow-hidden shadow-suave">
          <div className="flex items-center gap-3.5 bg-noturno px-5 py-4 text-white">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-lavanda">
              <IconePerfil perfil={d.perfil} className="h-8 w-8" />
            </span>
            <div>
              <p className="text-[11.5px] font-bold uppercase tracking-[.14em] text-lavanda">Perfil identificado</p>
              <p className="font-display text-[20px] font-black leading-tight">{d.p.nome}</p>
            </div>
          </div>
          <div className="px-5 pb-5 pt-5">
            <Medidor pct={d.pct} nivel={d.nivel} />
            <p className="mt-4 rounded-2xl bg-creme px-4 py-3.5 text-[15.5px] leading-relaxed text-noturno/80">
              {d.maior ? 'Seu filho' : 'Seu bebê'} tem um padrão de <b className="text-noturno">{d.p.curto}</b>: {d.p.problema}. Isso acontece <b className="text-noturno">{d.dur}</b>.
            </p>
          </div>
        </div>
      </section>

      {/* 2 · Causas */}
      <section className="wrap mt-8">
        <p className="rotulo text-alerta">O que identificamos</p>
        <h2 className="titulo mt-1 text-[22px]">As {d.pontos.length} causas das noites difíceis</h2>
        <ol className="mt-4 overflow-hidden rounded-[22px] bg-white shadow-cartao ring-1 ring-noturno/[.06]">
          {d.pontos.map((p, k) => (
            <li key={p.t} className="flex items-start gap-3.5 border-b border-noturno/[.06] px-4 py-3.5 last:border-0">
              <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-alerta-claro font-display text-[13px] font-black text-alerta-escuro">{k + 1}</span>
              <div>
                <p className="font-display text-[16px] font-extrabold leading-tight text-noturno">{p.t}</p>
                <p className="mt-0.5 text-[13.5px] leading-snug text-noturno/60">{p.d}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      {/* 3 · Custo */}
      <section className="relative mt-9 overflow-hidden bg-noturno py-8 text-white">
        <CeuNoturno />
        <div className="wrap relative">
          <h2 className="text-center font-display text-[21px] font-black leading-tight">
            Nos últimos <span className="text-lavanda">{tempoTxt}</span>, essas noites já custaram:
          </h2>
          <div className="mt-5 grid grid-cols-3 gap-2.5 text-center">
            {[
              { v: d.noites, s: '', t: 'noites sem descanso', c: 'text-lavanda' },
              { v: d.despertares, s: '', t: 'despertares de madrugada', c: 'text-[#F3A49E]' },
              { v: d.horasNinar, s: 'h', t: 'só para fazê-lo dormir', c: 'text-ambar' },
            ].map((x) => (
              <div key={x.t} className="rounded-2xl bg-white/[.08] px-2 py-4 ring-1 ring-white/10">
                <p className={`font-display text-[27px] font-black leading-none ${x.c}`}>
                  <Contador valor={x.v} sufixo={x.s} />
                </p>
                <p className="mt-1.5 text-[11.5px] leading-tight text-white/70">{x.t}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-5 max-w-[420px] text-center text-[15px] leading-relaxed text-white/85">
            Não é falta de amor nem de esforço. É um <b className="text-white">padrão que se repete toda noite</b> e, sem um plano, <b className="text-white">tende a se fortalecer</b>.
          </p>
          <p className="mt-2 text-center text-[11px] text-white/40">Estimativa feita a partir das suas respostas.</p>
        </div>
      </section>

      {/* 4 · Plano */}
      <section className="wrap mt-9">
        <p className="rotulo text-center text-sereno">A boa notícia</p>
        <h2 className="titulo mt-1 text-center text-[23px]">
          Esse padrão tem solução, e começa <span className="grifo-verde">na ordem certa</span>
        </h2>
        <p className="mx-auto mt-2 max-w-[420px] text-center text-[15px] leading-snug text-noturno/70">{d.respostaTentou}</p>
        <div className="mt-5 overflow-hidden rounded-[24px] bg-white shadow-suave ring-1 ring-sereno/20">
          <div className="bg-gradient-to-r from-sereno to-sereno-claro px-5 py-4 text-white">
            <p className="text-[11.5px] font-bold uppercase tracking-[.14em] text-white/80">Seu plano recomendado</p>
            <p className="font-display text-[20px] font-black leading-tight">Protocolo Berço em 7 Noites</p>
            <p className="mt-0.5 text-[13.5px] font-semibold text-white/85">Trilha {d.p.nome.replace('Sono ', '')}</p>
          </div>
          <ul className="space-y-3 px-5 py-4">
            {[
              { I: Target, k: 'Objetivo', v: `${d.maior ? 'Seu filho' : 'Seu bebê'} ${d.perfil === 'fragmentado' ? 'emendando os ciclos e dormindo mais tempo seguido' : 'adormecendo e ficando no próprio berço'}` },
              { I: Footprints, k: 'Primeira etapa', v: d.p.primeira },
              { I: Moon, k: 'Duração', v: '7 noites, um passo por noite' },
            ].map(({ I, k, v }) => (
              <li key={k} className="flex gap-3">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-salvia-bg text-sereno">
                  <I size={16} strokeWidth={2} />
                </span>
                <div>
                  <p className="text-[11.5px] font-bold uppercase tracking-[.08em] text-noturno/45">{k}</p>
                  <p className="text-[15px] font-semibold leading-snug text-noturno">{v}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="border-t border-noturno/[.06] px-3 pb-3 pt-1">
            <Projecao />
          </div>
        </div>
        <div className="mt-3 flex gap-3 rounded-2xl bg-salvia-bg px-4 py-3.5">
          <HeartHandshake size={22} className="mt-0.5 shrink-0 text-sereno" />
          <p className="text-[14.5px] leading-snug text-noturno/80">
            <b className="text-noturno">{d.respostaMedo.t}.</b> {d.respostaMedo.d}
          </p>
        </div>
        <p className="mt-2.5 flex gap-2 px-1 text-[12.5px] leading-snug text-noturno/55">
          <ShieldCheck size={15} className="mt-px shrink-0" /> {d.alertaSaude}
        </p>
      </section>

      {/* 5 · CTA */}
      <section className="wrap mt-9">
        <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-noturno to-noturno-claro px-5 py-7 text-center text-white shadow-suave">
          <CeuNoturno />
          <div className="relative">
            <Moon className="mx-auto text-lavanda" size={28} />
            <h2 className="mt-3 font-display text-[23px] font-black leading-tight">Hoje à noite pode ser a sua Noite 1</h2>
            <p className="mt-2 text-[15px] leading-relaxed text-white/85">
              Você já sabe o que trava o sono {dele}. Agora é seguir o plano, e o seu desejo de <b className="text-white">{d.desejo}</b> começa já na primeira noite.
            </p>
            <button type="button" onClick={seguir} className="btn-cta btn-brilho mt-6 animate-pulso">
              <span className="relative z-10">Quero acessar meu plano</span>
              <ArrowRight size={20} strokeWidth={2.6} className="relative z-10 shrink-0" />
            </button>
          </div>
        </div>
        <p className="mt-4 text-center text-[11.5px] leading-snug text-noturno/45">Avaliação educacional baseada nas respostas fornecidas. Não substitui a orientação do pediatra.</p>
      </section>

      <BarraFixa seguir={seguir} />
    </div>
  );
}

function BarraFixa({ seguir }: { seguir: () => void }) {
  const [ver, setVer] = useState(false);
  useEffect(() => {
    const f = () => setVer(scrollY > 520);
    f();
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  return (
    <div className={`fixed inset-x-0 bottom-0 z-30 border-t border-noturno/[.06] bg-creme/95 py-3 backdrop-blur transition-transform duration-300 ${ver ? 'translate-y-0' : 'translate-y-full'}`}>
      <div className="wrap">
        <button type="button" onClick={seguir} className="btn-cta btn-brilho !min-h-[52px] !text-[15px]">
          <span className="relative z-10">Ver meu plano de 7 noites</span>
          <ArrowRight size={18} strokeWidth={2.6} className="relative z-10 shrink-0" />
        </button>
      </div>
    </div>
  );
}
