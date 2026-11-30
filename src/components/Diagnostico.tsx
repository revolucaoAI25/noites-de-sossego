'use client';

import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, ArrowRight, Check, ClipboardList, Clock, HeartHandshake, Moon, ShieldCheck, Sparkles } from 'lucide-react';
import { diagnosticar, type Respostas } from '@/lib/quiz';
import { IconePerfil, Logo } from './Marca';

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
    <div className="cartao p-4">
      <p className="font-display text-[15px] font-extrabold text-noturno">Como o protocolo organiza as suas próximas noites</p>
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
  return (
    <div className="pb-28">
      <header className="wrap flex justify-center pt-5">
        <Logo tamanho={32} />
      </header>

      {/* 1 · Resultado */}
      <section className="wrap pt-5 text-center">
        <span className="inline-flex items-center gap-1.5 rounded-full bg-salvia-bg px-3 py-1 text-[12.5px] font-bold text-sereno">
          <Check size={14} strokeWidth={3} /> Avaliação concluída
        </span>
        <h1 className="mt-3 font-display text-[26px] font-black leading-[1.14] tracking-[-.015em] text-noturno">
          O sono de vocês está em nível <span className="text-alerta">{d.nivel.toLowerCase()}</span>, e o padrão está se fortalecendo
        </h1>
        <p className="mx-auto mt-2 max-w-[420px] text-[15px] leading-snug text-noturno/70">Leia até o final: abaixo está o que trava o sono {d.maior ? 'do seu filho' : 'do seu bebê'} e o plano para virar esse jogo em 7 noites.</p>
      </section>

      <section className="wrap mt-6">
        <div className="cartao overflow-hidden">
          <div className="flex items-center gap-3.5 bg-noturno px-5 py-4 text-white">
            <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/10 text-lavanda">
              <IconePerfil perfil={d.perfil} className="h-9 w-9" />
            </span>
            <div>
              <p className="text-[12px] font-bold uppercase tracking-[.14em] text-lavanda">Perfil identificado</p>
              <p className="font-display text-[21px] font-black leading-tight">{d.p.nome}</p>
            </div>
          </div>
          <div className="px-5 pb-5 pt-5">
            <Medidor pct={d.pct} nivel={d.nivel} />
            <p className="texto mt-4">{d.resumo}</p>
          </div>
        </div>
      </section>

      {/* 2 · Pontos identificados */}
      <section className="wrap mt-8">
        <h2 className="titulo text-[22px]">O que identificamos nas suas respostas</h2>
        <div className="mt-4 space-y-2.5">
          {d.pontos.map((p, k) => (
            <div key={p.t} className="flex gap-3 rounded-2xl border border-alerta/15 bg-white px-4 py-3.5 shadow-cartao animate-entra" style={{ animationDelay: `${k * 0.08}s` }}>
              <AlertTriangle size={20} className="mt-0.5 shrink-0 text-alerta" />
              <div>
                <p className="font-display text-[16px] font-extrabold leading-tight text-noturno">{p.t}</p>
                <p className="mt-0.5 text-[14px] leading-snug text-noturno/70">{p.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3 · O custo das noites */}
      <section className="mt-9 bg-noturno py-9 text-white">
        <div className="wrap">
          <p className="rotulo text-center text-lavanda">O que essas noites já custaram</p>
          <h2 className="mt-2 text-center font-display text-[23px] font-black leading-tight">Nos últimos {tempoTxt}, pelas suas respostas, foram cerca de:</h2>
          <div className="mt-6 grid grid-cols-3 gap-2.5 text-center">
            <div className="rounded-2xl bg-white/[.07] px-2 py-4">
              <p className="font-display text-[26px] font-black leading-none text-lavanda">
                <Contador valor={d.noites} />
              </p>
              <p className="mt-1.5 text-[12px] leading-tight text-white/70">noites sem descanso de verdade</p>
            </div>
            <div className="rounded-2xl bg-white/[.07] px-2 py-4">
              <p className="font-display text-[26px] font-black leading-none text-[#F3A49E]">
                <Contador valor={d.despertares} />
              </p>
              <p className="mt-1.5 text-[12px] leading-tight text-white/70">vezes acordando de madrugada</p>
            </div>
            <div className="rounded-2xl bg-white/[.07] px-2 py-4">
              <p className="font-display text-[26px] font-black leading-none text-ambar">
                <Contador valor={d.horasNinar} sufixo="h" />
              </p>
              <p className="mt-1.5 text-[12px] leading-tight text-white/70">só tentando fazê-lo dormir</p>
            </div>
          </div>
          <p className="mt-5 text-center text-[15px] leading-relaxed text-white/85">
            Não é falta de amor nem de esforço. É um <b className="text-white">padrão que se repete toda noite</b>, e você está pagando por ele com o seu descanso, a sua paciência e o seu tempo.
          </p>
          <p className="mt-3 text-center text-[11px] text-white/40">Estimativa feita a partir das suas próprias respostas.</p>
        </div>
      </section>

      {/* 4 · Se nada mudar */}
      <section className="wrap mt-9">
        <h2 className="titulo text-[22px]">Se nada mudar, as próximas semanas tendem a ser piores</h2>
        <div className="mt-4 space-y-3">
          {[
            { t: 'Cada noite repetida deixa o hábito mais automático', d: `Toda vez que ${d.filho} só consegue dormir com ${d.p.muleta}, essa associação fica mais forte. Esperar “passar sozinho” costuma fazer o contrário: o padrão endurece, e mudar depois dá mais trabalho e mais choro.` },
            { t: 'O cansaço vai se acumulando', d: d.impactos.length ? `Você já sente: ${d.impactos.length} dos efeitos da falta de sono que você marcou aparecem no seu dia a dia, e eles tendem a pesar mais a cada semana.` : 'Noites fragmentadas por semanas e meses deixam a mãe sem energia, sem paciência e sem tempo para si.' },
            { t: 'A família inteira passa a girar em torno da madrugada', d: 'Horários, humor, a relação do casal e até os outros filhos começam a se organizar em volta de uma noite que nunca termina.' },
          ].map((x) => (
            <div key={x.t} className="flex gap-3">
              <span className="mt-1 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-alerta-claro text-alerta">
                <Clock size={15} strokeWidth={2.6} />
              </span>
              <div>
                <p className="font-display text-[16.5px] font-extrabold leading-tight text-noturno">{x.t}</p>
                <p className="mt-1 text-[14.5px] leading-relaxed text-noturno/75">{x.d}</p>
              </div>
            </div>
          ))}
        </div>
        <p className="mt-5 rounded-2xl bg-lavanda-bg px-4 py-3.5 text-[15px] leading-relaxed text-noturno/85">{d.respostaTentou}</p>
      </section>

      {/* 5 · Plano indicado */}
      <section className="wrap mt-9">
        <p className="rotulo text-center text-sereno">A boa notícia</p>
        <h2 className="titulo mt-2 text-center text-[23px]">Identificamos o caminho indicado para a situação que você relatou</h2>
        <div className="cartao mt-5 overflow-hidden">
          <div className="flex items-center gap-2 bg-salvia-bg px-5 py-3">
            <ClipboardList size={18} className="text-sereno" />
            <p className="font-display text-[14px] font-black uppercase tracking-[.08em] text-sereno">Seu plano recomendado</p>
          </div>
          <dl className="divide-y divide-noturno/[.06] px-5">
            {[
              ['Objetivo', `Ajudar ${d.filho} a ${d.perfil === 'fragmentado' ? 'emendar os ciclos e dormir mais tempo seguido' : 'adormecer e permanecer no próprio berço'}`],
              ['Trilha', `${d.p.nome} · ${d.p.foco}`],
              ['Primeira etapa', d.p.primeira],
              ['Método', 'Método das 3 Transições do Sono: Preparar, Transferir e Consolidar'],
              ['Duração inicial', '7 noites, com um passo por noite'],
            ].map(([k, v]) => (
              <div key={k} className="grid grid-cols-[110px_1fr] gap-3 py-3">
                <dt className="text-[13px] font-bold uppercase tracking-[.06em] text-noturno/45">{k}</dt>
                <dd className="text-[14.5px] font-semibold leading-snug text-noturno">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
        <div className="mt-4">
          <Projecao />
        </div>
        <div className="mt-4 flex gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-cartao">
          <HeartHandshake size={22} className="mt-0.5 shrink-0 text-sereno" />
          <p className="text-[14.5px] leading-relaxed text-noturno/80">{d.respostaMedo}</p>
        </div>
        {d.alertaSaude && (
          <div className="mt-3 flex gap-3 rounded-2xl bg-ambar-claro px-4 py-3.5">
            <ShieldCheck size={22} className="mt-0.5 shrink-0 text-[#B07A1E]" />
            <p className="text-[14px] leading-relaxed text-noturno/80">{d.alertaSaude}</p>
          </div>
        )}
      </section>

      {/* 6 · Urgência + CTA */}
      <section className="wrap mt-10">
        <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-br from-noturno to-noturno-claro px-5 py-7 text-center text-white">
          <Moon className="mx-auto text-lavanda" size={30} />
          <h2 className="mt-3 font-display text-[23px] font-black leading-tight">Hoje à noite pode ser a Noite 1, ou mais uma madrugada igual às outras</h2>
          <p className="mt-3 text-[15px] leading-relaxed text-white/85">
            Você já sabe o que está travando o sono {d.maior ? 'do seu filho' : 'do seu bebê'}. Cada noite sem um plano reforça o ciclo. Com o passo a passo certo, o seu desejo de <b className="text-white">{d.desejo}</b> começa a sair do papel já na primeira noite.
          </p>
          <Reserva />
          <button type="button" onClick={seguir} className="btn-cta btn-brilho mt-6 animate-pulso">
            <span className="relative z-10">Quero acessar meu plano de 7 noites</span>
            <ArrowRight size={20} strokeWidth={2.6} className="relative z-10 shrink-0" />
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-[12.5px] text-white/60">
            <Sparkles size={13} /> Conheça o protocolo indicado para o perfil {d.p.nome.replace('Sono ', '').toLowerCase()}
          </p>
        </div>
        <p className="mt-4 text-center text-[11.5px] leading-snug text-noturno/45">Avaliação educacional baseada nas respostas fornecidas. Não substitui a orientação do pediatra.</p>
      </section>

      <BarraFixa seguir={seguir} />
    </div>
  );
}

/** Contagem de 15 minutos: o resultado e a condição de hoje ficam reservados. */
function Reserva() {
  const [s, setS] = useState(15 * 60);
  useEffect(() => {
    let fim = Date.now() + 15 * 60 * 1000;
    try {
      const g = Number(sessionStorage.getItem('nds:reserva'));
      if (g > Date.now()) fim = g;
      else sessionStorage.setItem('nds:reserva', String(fim));
    } catch {
      /* sem armazenamento */
    }
    const t = setInterval(() => setS(Math.max(0, Math.round((fim - Date.now()) / 1000))), 1000);
    setS(Math.max(0, Math.round((fim - Date.now()) / 1000)));
    return () => clearInterval(t);
  }, []);
  const mm = String(Math.floor(s / 60)).padStart(2, '0');
  const ss = String(s % 60).padStart(2, '0');
  return (
    <p className="mx-auto mt-5 flex w-fit items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-[13px] text-white/85">
      <Clock size={14} className="text-ambar" /> Plano e condição de lançamento reservados por <b className="tabular-nums text-ambar">{mm}:{ss}</b>
    </p>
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
