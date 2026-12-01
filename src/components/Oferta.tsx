'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, BadgeCheck, Check, ChevronDown, Gift, GraduationCap, Heart, Lock, Mail, Moon, Quote, ShieldCheck, Smartphone, Star, X, Zap } from 'lucide-react';
import { brl, checkout, depoimentos, depoimentosPrints, depoimentosTeste, especialista, telas, garantiaDias, marca, preco, precoDe, prova, valorBR } from '@/config/oferta';
import { diagnosticar, type Respostas } from '@/lib/quiz';
import { destinoCheckout, track } from '@/lib/tracking';
import { CapaBonus, CapaProtocolo, CelularProtocolo, KitCompleto } from './Capas';
import { CeuNoturno, Estrela, IconePerfil, LuaBebe, Logo } from './Marca';
import { Rico } from './Rico';
import { Carrossel } from './Carrossel';

/* ============================== PEÇAS ============================== */

function Comprar({ children = 'Quero garantir meu plano hoje', className = '' }: { children?: React.ReactNode; className?: string }) {
  return (
    <a
      href={checkout || '#preco'}
      onClick={(e) => {
        if (!checkout) return;
        e.preventDefault();
        track('InitiateCheckout', { value: preco, currency: 'BRL', content_name: marca.produto });
        window.location.href = destinoCheckout(checkout, e.currentTarget.href);
      }}
      className={`btn-cta btn-brilho animate-pulso ${className}`}
    >
      <span className="relative z-10">{children}</span>
      <ArrowRight size={20} strokeWidth={2.6} className="relative z-10 shrink-0" />
    </a>
  );
}

/** Contagem até a meia-noite (a condição de lançamento vale para o dia). */
function Relogio() {
  const [s, setS] = useState<number | null>(null);
  useEffect(() => {
    const f = () => {
      const a = new Date();
      const m = new Date(a);
      m.setHours(24, 0, 0, 0);
      setS(Math.max(0, Math.floor((+m - +a) / 1000)));
    };
    f();
    const t = setInterval(f, 1000);
    return () => clearInterval(t);
  }, []);
  if (s === null) return null;
  const p = (n: number) => String(n).padStart(2, '0');
  return (
    <span className="font-display font-black tabular-nums">
      {p(Math.floor(s / 3600))}:{p(Math.floor((s % 3600) / 60))}:{p(s % 60)}
    </span>
  );
}

const desconto = Math.round((1 - preco / precoDe) * 100);

function Preco({ escuro = false }: { escuro?: boolean }) {
  return (
    <div className="text-center">
      <p className={`text-[15px] ${escuro ? 'text-white/70' : 'text-noturno/60'}`}>
        de <s>{brl(precoDe)}</s> por apenas
      </p>
      <p className={`mt-1 font-display text-[66px] font-black leading-none tracking-[-.04em] ${escuro ? 'text-white' : 'text-noturno'}`}>
        <span className="mr-1 align-top text-[24px] tracking-normal">R$</span>
        {valorBR(preco)}
      </p>
      <p className={`mt-2 text-[13.5px] font-semibold ${escuro ? 'text-white/70' : 'text-noturno/60'}`}>pagamento único · sem mensalidade</p>
    </div>
  );
}

function Selos({ escuro = false }: { escuro?: boolean }) {
  const c = escuro ? 'text-white/75' : 'text-noturno/60';
  return (
    <div className={`mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[12.5px] font-semibold ${c}`}>
      <span className="inline-flex items-center gap-1">
        <Zap size={14} /> Acesso imediato
      </span>
      <span className="inline-flex items-center gap-1">
        <ShieldCheck size={14} /> Garantia de {garantiaDias} dias
      </span>
      <span className="inline-flex items-center gap-1">
        <Lock size={14} /> Compra segura
      </span>
    </div>
  );
}

/** Caixa de preço com selo de desconto. */
function CaixaPreco({ escuro = false, botao, id }: { escuro?: boolean; botao?: React.ReactNode; id?: string }) {
  return (
    <div id={id} className={`relative mx-auto max-w-[440px] scroll-mt-6 rounded-[26px] px-5 pb-6 pt-7 ${escuro ? 'bg-white/[.07] ring-1 ring-white/15' : 'bg-white shadow-suave ring-1 ring-sereno/25'}`}>
      <span className="absolute -top-3.5 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-ambar px-3.5 py-1 font-display text-[11.5px] font-black uppercase tracking-[.1em] text-noturno shadow-md">
        Oferta de lançamento · {desconto}% off
      </span>
      <p className={`text-center font-display text-[13px] font-black uppercase tracking-[.12em] ${escuro ? 'text-lavanda' : 'text-sereno'}`}>Protocolo completo + 3 bônus</p>
      <div className="mt-2">
        <Preco escuro={escuro} />
      </div>
      <Comprar className="mt-5">{botao}</Comprar>
      <Selos escuro={escuro} />
    </div>
  );
}

/** Selo circular de garantia com texto girando devagar em volta. */
function SeloGarantia({ dias }: { dias: number }) {
  return (
    <div className="relative h-[132px] w-[132px]">
      <svg viewBox="0 0 132 132" className="absolute inset-0 h-full w-full animate-gira-lento" aria-hidden>
        <defs>
          <path id="selo-circ" d="M66 66m-52 0a52 52 0 1 1 104 0a52 52 0 1 1-104 0" />
        </defs>
        <text fontFamily="var(--font-nunito)" fontWeight="900" fontSize="9.6" letterSpacing="2.1" fill="#537D70">
          <textPath href="#selo-circ">GARANTIA INCONDICIONAL • RISCO ZERO • </textPath>
        </text>
      </svg>
      <div className="absolute inset-[22px] grid place-items-center rounded-full bg-gradient-to-br from-sereno to-sereno-escuro text-white shadow-[0_12px_28px_-10px_rgba(63,100,87,.7)] ring-4 ring-white">
        <div className="text-center leading-none">
          <ShieldCheck size={18} className="mx-auto opacity-80" />
          <p className="mt-0.5 font-display text-[34px] font-black">{dias}</p>
          <p className="font-display text-[10px] font-black tracking-[.2em]">DIAS</p>
        </div>
      </div>
    </div>
  );
}

function Titulo({ rotulo, children, claro = false, className = '' }: { rotulo?: string; children: React.ReactNode; claro?: boolean; className?: string }) {
  return (
    <div className={`text-center ${className}`}>
      {rotulo && <p className={`rotulo ${claro ? 'text-lavanda' : 'text-sereno'}`}>{rotulo}</p>}
      <h2 className={`mt-2 font-display text-[26px] font-black leading-[1.14] tracking-[-.015em] sm:text-[29px] ${claro ? 'text-white' : 'text-noturno'}`}>{children}</h2>
    </div>
  );
}

function Estrelas({ size = 16 }: { size?: number }) {
  return (
    <span className="inline-flex text-ambar">
      {[0, 1, 2, 3, 4].map((k) => (
        <Star key={k} size={size} fill="currentColor" strokeWidth={0} />
      ))}
    </span>
  );
}

/* ============================== TEXTOS POR PERFIL ============================== */

const SUB: Record<string, string> = {
  colo: 'Mesmo que hoje ele só durma no colo e acorde no segundo em que encosta no berço.',
  mama: 'Mesmo que hoje ele só durma mamando, e sem precisar parar de amamentar.',
  presenca: 'Mesmo que hoje ele só durma com você deitada ao lado ou dentro do quarto.',
  fragmentado: 'Mesmo que hoje ele acorde várias vezes e cada madrugada pareça não ter fim.',
};

const OBJ: Record<string, { t: string; d: string }> = {
  choro: { t: 'Sem deixar seu bebê chorando sozinho', d: 'As mudanças são graduais e com acolhimento: você continua por perto em cada etapa.' },
  amamentar: { t: 'Sem parar de amamentar', d: 'O método não exige desmame nem a retirada das mamadas que ele ainda precisa.' },
  abandono: { t: 'Sem ele se sentir abandonado', d: 'A sua participação diminui aos poucos, no ritmo dele, sem tirar o acolhimento de uma vez.' },
  funcionar: { t: 'Feito para o perfil do seu filho', d: 'Trilhas para os 4 perfis de sono e adaptações por idade. Se precisar, você repete a etapa.' },
  frustrar: { t: 'Não é mais uma dica solta', d: 'Uma sequência com começo, meio e fim, em vez de uma técnica diferente a cada noite.' },
  dificil: { t: 'Sem estudar por horas', d: 'Um passo por noite, com checklist. Você lê em 5 minutos no celular e aplica.' },
  rotina: { t: 'Sem precisar de uma rotina perfeita', d: 'As orientações se adaptam à realidade da sua família, inclusive sem ajuda de madrugada.' },
};

const ITENS = [
  { tipo: 'protocolo' as const, t: 'Protocolo Berço em 7 Noites', d: 'As 7 noites passo a passo, trilhas para os 4 perfis, adaptações por idade e checklists.', v: 47, principal: true },
  { tipo: 'diario' as const, t: 'Diário das 7 Noites', d: 'Registre a evolução e veja a melhora no papel.', v: 17 },
  { tipo: 'checklist' as const, t: 'Checklist do Quarto Perfeito', d: 'Luz, temperatura, sons e berço seguro em 5 minutos.', v: 13 },
  { tipo: 'mapa' as const, t: 'Mapa do Sono por Idade', d: 'Quanto e como ele precisa dormir em cada fase.', v: 20 },
];

/* ============================== PÁGINA ============================== */

export function Oferta({ resp }: { resp: Respostas }) {
  const d = diagnosticar(resp);
  const medo = typeof resp.medo === 'string' ? resp.medo : 'choro';
  const objecoes = [OBJ[medo] || OBJ.choro, ...['choro', 'amamentar', 'dificil', 'rotina'].filter((k) => k !== medo).map((k) => OBJ[k])].slice(0, 4);
  const bebe = d.maior ? 'seu filho' : 'seu bebê';
  const total = ITENS.reduce((a, x) => a + x.v, 0);

  return (
    <div className="pb-24">
      <div className="bg-noturno py-2 text-center text-[12.5px] font-semibold text-white">
        Condição de lançamento com 3 bônus · termina em <Relogio />
      </div>

      {/* 1 · Topo */}
      <section className="relative overflow-hidden bg-gradient-to-b from-lavanda-bg via-creme to-creme pb-12 pt-5">
        <Estrela className="absolute left-[7%] top-24 h-3 w-3 animate-cintila" cor="#B8B9DB" />
        <Estrela className="absolute right-[9%] top-40 h-2.5 w-2.5 animate-cintila [animation-delay:1.2s]" cor="#B8B9DB" />
        <div className="wrap relative">
          <div className="flex justify-center">
            <Logo tamanho={32} />
          </div>
          <div className="mt-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-sereno shadow-cartao">
              <IconePerfil perfil={d.perfil} className="h-4 w-4" /> Plano indicado para o perfil {d.p.nome.replace('Sono ', '')}
            </span>
          </div>
          <h1 className="mt-4 text-center font-display text-[30px] font-black leading-[1.08] tracking-[-.02em] text-noturno sm:text-[34px]">
            Em 7 noites, {bebe} dormindo <span className="grifo">no próprio berço</span>. E você dormindo a noite inteira de novo.
          </h1>
          <p className="mx-auto mt-3 max-w-[440px] text-center text-[16px] leading-relaxed text-noturno/75">
            O passo a passo, noite por noite, para quebrar o Ciclo de Dependência do Sono. {SUB[d.perfil]} <b className="text-noturno">Sem deixá-lo chorando sozinho.</b>
          </p>
          <KitCompleto className="mt-7" />
          <div className="mt-8">
            <CaixaPreco id="preco" />
          </div>
          <div className="mt-5 flex items-center justify-center gap-2 text-[13px] text-noturno/65">
            <Estrelas size={14} />
            <span>
              <b className="text-noturno">{prova.nota}</b> · {prova.avaliacoes} avaliações · <b className="text-noturno">{prova.maes}</b> mães
            </span>
          </div>
        </div>
      </section>

      {/* 2 · Depoimentos (logo após o topo) */}
      <section className="bg-white py-12">
        <div className="wrap">
          <Titulo rotulo="Resultados de quem aplicou">
            “Primeira vez em meses que <span className="grifo">eu dormi a noite toda</span>”
          </Titulo>
        </div>
        <div className="mx-auto mt-6 max-w-[1100px]">
          {depoimentosPrints.length ? (
            <Carrossel
              rotulo="Prints de depoimentos de mães"
              duracao={depoimentosPrints.length * 7}
              itens={depoimentosPrints.map((d, i) => (
                <Image key={d.img} src={d.img} alt={`Depoimento ${i + 1}`} width={d.w} height={d.h} sizes="(max-width: 640px) 230px, 252px" className="h-[420px] w-auto rounded-[22px] shadow-suave ring-1 ring-noturno/[.06] sm:h-[460px]" />
              ))}
            />
          ) : (
            <Carrossel
              rotulo="Mensagens de mães que aplicaram o protocolo"
              duracao={depoimentos.length * 8}
              itens={depoimentos.map((x) => (
                <div key={x.nome} className="flex h-full w-[272px] flex-col overflow-hidden rounded-[22px] bg-[#EDE6DA] shadow-suave ring-1 ring-noturno/[.06]">
                  <div className="flex items-center gap-2.5 bg-sereno px-3.5 py-2.5 text-white">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-white/20 font-display text-[13px] font-black">{x.nome[0]}</span>
                    <div className="min-w-0">
                      <p className="truncate font-display text-[14px] font-extrabold leading-tight">{x.nome}</p>
                      <p className="truncate text-[11px] text-white/75">{x.idade}</p>
                    </div>
                  </div>
                  <div className="flex-1 p-3">
                    <div className="rounded-[14px] rounded-tl-[4px] bg-white px-3.5 pb-2 pt-2.5 shadow-sm">
                      <p className="text-[14.5px] leading-snug text-noturno">{x.txt}</p>
                      <p className="mt-1 flex items-center justify-end gap-1 text-[10.5px] text-noturno/40">
                        {x.hora}
                        <span className="inline-flex text-[#53BDEB]">
                          <Check size={12} strokeWidth={3} />
                          <Check size={12} strokeWidth={3} className="-ml-[7px]" />
                        </span>
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            />
          )}
        </div>
        <div className="wrap">
          {depoimentosTeste && <p className="text-center text-[11px] text-noturno/40">Mensagens ilustrativas de aplicação do protocolo.</p>}
        </div>
      </section>

      {/* 3 · Por que esse plano */}
      <section className="wrap mt-12">
        <Titulo rotulo="Seu diagnóstico">Por que esse plano foi indicado para vocês</Titulo>
        <div className="mt-6 overflow-hidden rounded-[24px] bg-white shadow-suave ring-1 ring-noturno/[.06]">
          <div className="flex items-center gap-3 bg-noturno px-5 py-3.5 text-white">
            <IconePerfil perfil={d.perfil} className="h-7 w-7 shrink-0 text-lavanda" />
            <p className="font-display text-[17px] font-black leading-tight">{d.p.nome}</p>
            <span className="ml-auto shrink-0 rounded-full bg-alerta px-2.5 py-0.5 text-[11px] font-black uppercase tracking-[.06em]">{d.nivel}</span>
          </div>
          <div className="px-5 py-5">
            <p className="texto">
              A principal dificuldade está na <b className="text-noturno">{d.p.curto}</b>: {d.p.problema}.
            </p>
            <p className="texto mt-3">
              O protocolo traz uma trilha específica para <b className="text-noturno">{d.p.foco}</b>, numa sequência gradual.
            </p>
          </div>
          <p className="border-t border-sereno/15 bg-salvia-bg px-5 py-4 font-display text-[16.5px] font-extrabold leading-snug text-noturno">
            Chega de testar uma técnica diferente a cada noite. A partir de hoje, você tem <span className="grifo-verde">a ordem exata do que fazer</span>.
          </p>
        </div>
      </section>

      {/* 4 · Antes e depois */}
      <section className="wrap mt-14">
        <Titulo rotulo="A transformação">Daqui a 7 noites, a sua casa pode estar assim</Titulo>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[24px] bg-alerta-claro/70 p-5 ring-1 ring-alerta/10">
            <p className="font-display text-[14px] font-black uppercase tracking-[.1em] text-alerta-escuro">Hoje</p>
            <ul className="mt-3 space-y-2.5">
              {['Horas tentando fazê-lo dormir', 'Acordar várias vezes de madrugada', 'Repetir tudo a cada despertar', 'Acordar cansada e sem paciência'].map((t) => (
                <li key={t} className="flex gap-2 text-[15px] leading-snug text-noturno/80">
                  <X size={17} className="mt-0.5 shrink-0 text-alerta" strokeWidth={3} /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[24px] bg-salvia-bg p-5 shadow-suave ring-1 ring-sereno/20">
            <p className="font-display text-[14px] font-black uppercase tracking-[.1em] text-sereno">Com o protocolo</p>
            <ul className="mt-3 space-y-2.5">
              {['Ele adormecendo no próprio berço', 'Noites mais longas e previsíveis', 'Você com horas livres à noite', 'Mais energia e paciência no dia'].map((t) => (
                <li key={t} className="flex gap-2 text-[15px] font-semibold leading-snug text-noturno">
                  <Check size={17} className="mt-0.5 shrink-0 text-sereno" strokeWidth={3} /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5 · As 7 noites */}
      <section className="relative mt-14 overflow-hidden bg-noturno py-12 text-white">
        <CeuNoturno />
        <div className="wrap relative">
          <Titulo rotulo="Preparar → Transferir → Consolidar" claro>
            Você sabe <span className="text-lavanda">exatamente</span> o que fazer em cada noite
          </Titulo>
          <div className="mt-7 space-y-2">
            {[
              ['1', 'Preparar', 'Identifique o padrão de sono dele'],
              ['2', 'Preparar', 'Prepare o ambiente e o berço'],
              ['3', 'Preparar', 'Construa a sequência de adormecimento'],
              ['4', 'Transferir', 'Inicie a transição gradual para o berço'],
              ['5', 'Transferir', 'Trabalhe a autonomia, com você por perto'],
              ['6', 'Consolidar', 'Organize os despertares da madrugada'],
              ['7', 'Consolidar', 'Consolide os avanços'],
            ].map(([n, et, t]) => (
              <div key={n} className="flex items-center gap-3 rounded-2xl bg-white/[.07] px-3.5 py-2.5 ring-1 ring-white/[.06]">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lavanda text-noturno">
                  <span className="text-center font-display leading-none">
                    <span className="block text-[9.5px] font-black tracking-[.08em]">NOITE</span>
                    <span className="text-[18px] font-black">{n}</span>
                  </span>
                </span>
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-[.12em] text-lavanda/80">{et}</p>
                  <p className="text-[15px] font-semibold leading-snug">{t}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-[14.5px] leading-relaxed text-white/80">
            Não é um curso. Você abre no celular, <b className="text-white">lê o passo da noite em 5 minutos</b> e aplica.
          </p>
        </div>
      </section>

      {/* 6 · Por dentro */}
      <section className="wrap mt-14">
        <Titulo rotulo="Por dentro do plano">Tudo o que você precisa, na hora que precisa</Titulo>
        {telas.length ? (
          <div className="mt-6">
            <Carrossel
              rotulo="Telas do protocolo"
              duracao={telas.length * 6}
              itens={telas.map((src, i) => (
                <div key={src} className="w-[200px] rounded-[30px] bg-noturno-escuro p-[6px] shadow-livro">
                  <div className="relative aspect-[9/19] overflow-hidden rounded-[25px] bg-creme">
                    <Image src={src} alt={`Página ${i + 1} do protocolo`} fill sizes="200px" className="object-cover object-top" />
                  </div>
                </div>
              ))}
            />
          </div>
        ) : (
          <div className="mt-6 grid grid-cols-[42%_1fr] items-center gap-4">
            <CelularProtocolo />
            <ul className="space-y-2.5">
              {['O objetivo de cada noite', 'Passo a passo prático', 'Checklist de aplicação', 'Adaptações para o perfil dele', 'O que fazer se ele chorar', 'Quando repetir a etapa'].map((t) => (
                <li key={t} className="flex gap-2 text-[14px] font-semibold leading-snug text-noturno">
                  <Check size={16} className="mt-0.5 shrink-0 text-sereno" strokeWidth={3} /> {t}
                </li>
              ))}
            </ul>
          </div>
        )}
        <p className="mt-5 flex items-center justify-center gap-2 text-center text-[13.5px] text-noturno/60">
          <Smartphone size={15} /> PDF para consultar no celular, inclusive às 3 da manhã.
        </p>
      </section>

      {/* 7 · Quem criou */}
      <section className="mt-14 bg-gradient-to-b from-lavanda-bg to-creme py-12">
        <div className="wrap">
          <Titulo rotulo="Quem criou o método">Conheça a {especialista.nome.split(' ')[0]}</Titulo>
          <div className="relative mt-6 overflow-hidden rounded-[28px] bg-noturno shadow-livro">
            <div className="relative aspect-[4/5]">
              {especialista.fotoDestaque || especialista.fotoFamilia ? (
                <Image src={especialista.fotoDestaque || especialista.fotoFamilia} alt={especialista.nome} fill sizes="520px" className="object-cover" />
              ) : (
                <>
                  <CeuNoturno />
                  <LuaBebe className="absolute left-1/2 top-[40%] h-28 w-28 -translate-x-1/2 -translate-y-1/2 animate-flutua" />
                </>
              )}
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noturno via-noturno/75 to-transparent px-5 pb-10 pt-24 text-white">
                <p className="font-display text-[26px] font-black leading-tight">{especialista.nome}</p>
                <p className="text-[14px] font-semibold text-lavanda">{especialista.papel}</p>
                <p className="mt-0.5 text-[13px] text-white/70">{especialista.curto}</p>
              </div>
            </div>
          </div>
          <div className="relative z-10 mx-3 -mt-6 grid grid-cols-3 gap-2 rounded-[20px] bg-white p-3 text-center shadow-suave">
            {especialista.credenciais.map((c) => (
              <div key={c.n} className="px-1">
                <p className="font-display text-[19px] font-black leading-none text-noturno">{c.n}</p>
                <p className="mt-1 text-[11px] leading-tight text-noturno/60">{c.t}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[22px] bg-white p-5 shadow-cartao ring-1 ring-noturno/[.06]">
            <p className="rotulo text-sereno">Por que ela é especialista</p>
            <ul className="mt-3 space-y-3">
              {especialista.especialidade.map((t) => (
                <li key={t.slice(0, 24)} className="flex gap-3 text-[14.5px] leading-snug text-noturno/75">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-salvia-bg text-sereno">
                    <BadgeCheck size={15} />
                  </span>
                  <span>
                    <Rico t={t} />
                  </span>
                </li>
              ))}
            </ul>
            {especialista.formacoes.length > 0 && (
              <div className="mt-4 flex flex-wrap gap-2 border-t border-noturno/[.06] pt-4">
                {especialista.formacoes.map((f) => (
                  <span key={f} className="inline-flex items-center gap-1.5 rounded-full bg-lavanda-bg px-3 py-1 text-[12.5px] font-semibold text-noturno">
                    <GraduationCap size={14} className="text-lavanda-forte" /> {f}
                  </span>
                ))}
              </div>
            )}
          </div>
          <blockquote className="mt-6 rounded-[22px] bg-noturno px-5 py-5 text-white">
            <Quote size={22} className="text-lavanda" />
            <p className="mt-2 font-display text-[19px] font-extrabold leading-snug">{especialista.citacao}</p>
          </blockquote>
          <div className="mt-5 space-y-3.5">
            {especialista.historia.map((p) => (
              <p key={p.slice(0, 20)} className="text-[15.5px] leading-relaxed text-noturno/75">
                <Rico t={p} />
              </p>
            ))}
          </div>
          {especialista.fotoFamilia && especialista.fotoDestaque && (
            <div className="relative mt-5 aspect-[4/3] overflow-hidden rounded-[22px] shadow-suave">
              <Image src={especialista.fotoFamilia} alt={`${especialista.nome} com os filhos`} fill sizes="520px" className="object-cover" />
            </div>
          )}
        </div>
      </section>

      {/* 8 · Entregáveis + valor */}
      <section className="wrap mt-12">
        <Titulo rotulo="Tudo o que você recebe hoje">
          Protocolo completo <span className="text-sereno">+ 3 bônus</span> de presente
        </Titulo>
        <div className="mt-6 overflow-hidden rounded-[26px] bg-white shadow-suave ring-1 ring-noturno/[.06]">
          {ITENS.map((b, k) => (
            <div key={b.t} className={`flex gap-4 border-b border-noturno/[.06] p-4 ${b.principal ? 'bg-lavanda-bg' : ''}`}>
              <div className="w-[76px] shrink-0">{b.tipo === 'protocolo' ? <CapaProtocolo /> : <CapaBonus tipo={b.tipo} />}</div>
              <div className="min-w-0 flex-1">
                {b.principal ? (
                  <p className="font-display text-[10.5px] font-black uppercase tracking-[.12em] text-lavanda-forte">Produto principal</p>
                ) : (
                  <p className="inline-flex items-center gap-1 rounded-full bg-sereno px-2 py-0.5 font-display text-[10px] font-black uppercase tracking-[.1em] text-white">
                    <Gift size={10} /> Bônus {k}
                  </p>
                )}
                <p className="mt-1 font-display text-[16.5px] font-black leading-tight text-noturno">{b.t}</p>
                <p className="mt-1 text-[13.5px] leading-snug text-noturno/65">{b.d}</p>
                <p className="mt-1.5 text-[12.5px] font-bold">
                  <s className="text-noturno/40">{brl(b.v)}</s> {!b.principal && <span className="ml-1 text-sereno">grátis hoje</span>}
                </p>
              </div>
            </div>
          ))}
          <div className="flex items-center justify-between bg-creme px-5 py-4">
            <span className="text-[14px] font-semibold text-noturno/60">Valor total</span>
            <s className="font-display text-[19px] font-black text-noturno/40">{brl(total)}</s>
          </div>
          <div className="flex items-center justify-between bg-noturno px-5 py-4 text-white">
            <span className="font-display text-[15px] font-black uppercase tracking-[.06em]">Hoje você paga</span>
            <span className="font-display text-[28px] font-black leading-none">{brl(preco)}</span>
          </div>
        </div>
        <div className="mt-6">
          <Comprar />
          <Selos />
        </div>
      </section>

      {/* 9 · Objeções */}
      <section className="wrap mt-14">
        <Titulo rotulo="Do jeito que você queria">Fique tranquila</Titulo>
        <div className="mt-6 grid gap-2.5">
          {objecoes.map((o, k) => (
            <div key={o.t} className={`flex gap-3 rounded-2xl px-4 py-4 ${k === 0 ? 'bg-salvia-bg ring-1 ring-sereno/25' : 'bg-white shadow-cartao'}`}>
              <BadgeCheck size={22} className="mt-0.5 shrink-0 text-sereno" />
              <div>
                <p className="font-display text-[16.5px] font-extrabold leading-tight text-noturno">{o.t}</p>
                <p className="mt-0.5 text-[14px] leading-snug text-noturno/65">{o.d}</p>
              </div>
            </div>
          ))}
        </div>
        <div className="mt-5 grid grid-cols-2 gap-2">
          {['Só dorme no colo', 'Só dorme mamando', 'Não aceita o berço', 'Acorda muitas vezes'].map((t) => (
            <div key={t} className="flex items-center gap-2 rounded-xl bg-white px-3 py-2.5 text-[13px] font-semibold text-noturno shadow-cartao">
              <Moon size={14} className="shrink-0 text-lavanda-forte" /> {t}
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-[13px] text-noturno/55">Indicado de 6 meses a 3 anos, com adaptações para os menores.</p>
      </section>

      {/* 10 · Oferta final */}
      <section className="relative mt-14 overflow-hidden bg-gradient-to-b from-noturno to-noturno-escuro pb-12 pt-12 text-white">
        <CeuNoturno />
        <div className="wrap relative">
          <Titulo rotulo="Sua decisão de hoje" claro>
            Comece hoje a construir as <span className="text-lavanda">noites de sossego</span> que vocês merecem
          </Titulo>
          <KitCompleto className="mt-7" />
          <div className="mx-auto mt-6 grid max-w-[440px] grid-cols-2 gap-x-4 gap-y-2.5">
            {['Protocolo em 7 noites', 'Trilha do perfil dele', 'Adaptações por idade', 'Diário das 7 Noites', 'Checklist do Quarto', 'Mapa do Sono'].map((t, k) => (
              <p key={t} className="flex items-center gap-2 text-[14px] font-semibold leading-tight">
                <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full ${k < 3 ? 'bg-lavanda text-noturno' : 'bg-salvia text-noturno'}`}>
                  {k < 3 ? <Check size={12} strokeWidth={3.5} /> : <Gift size={11} strokeWidth={2.6} />}
                </span>
                {t}
              </p>
            ))}
          </div>
          <div className="mt-10">
            <CaixaPreco escuro botao="Garantir minhas noites de volta" />
          </div>
        </div>
      </section>

      {/* 11 · Garantia */}
      <section className="wrap mt-14">
        <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-white via-white to-salvia-bg px-5 pb-7 pt-8 shadow-suave ring-1 ring-sereno/15">
          <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-salvia/20 blur-2xl" />
          <div className="relative flex flex-col items-center text-center">
            <SeloGarantia dias={garantiaDias} />
            <p className="rotulo mt-5 text-sereno">Risco zero para você</p>
            <h2 className="mt-2 font-display text-[25px] font-black leading-[1.14] tracking-[-.015em] text-noturno">
              Aplique as 7 noites. <span className="grifo-verde">Se não funcionar, seu dinheiro volta.</span>
            </h2>
            <div className="mt-6 grid w-full gap-2 text-left sm:grid-cols-3">
              {[
                { I: BadgeCheck, t: '100% do valor de volta' },
                { I: Heart, t: 'Sem perguntas nem burocracia' },
                { I: Mail, t: `Basta um e-mail em até ${garantiaDias} dias` },
              ].map(({ I, t }) => (
                <p key={t} className="flex items-center gap-2.5 rounded-[14px] bg-white/80 px-3.5 py-3 text-[14.5px] font-semibold leading-snug text-noturno ring-1 ring-noturno/[.06]">
                  <I size={18} className="shrink-0 text-sereno" /> {t}
                </p>
              ))}
            </div>
            <Comprar className="mt-6">Garantir meu plano sem risco</Comprar>
          </div>
        </div>
      </section>

      {/* 12 · FAQ */}
      <section className="wrap mt-14">
        <Titulo>Perguntas frequentes</Titulo>
        <div className="mt-6 space-y-2.5">
          {[
            ['Vou precisar deixar meu bebê chorando sozinho?', 'Não. As mudanças são graduais e com acolhimento. Isso não significa ausência total de choro, mas você nunca vai deixá-lo sozinho chorando.'],
            ['Preciso parar de amamentar?', 'Não. O protocolo não exige desmame nem a retirada das mamadas que ele ainda precisa.'],
            ['Em quanto tempo vou ver resultado?', 'O plano organiza as 7 primeiras noites. Muitas mães percebem mudanças já nos primeiros dias; o ritmo depende da idade e de cada criança.'],
            ['Meu bebê dorme na minha cama. Posso aplicar?', 'Sim. O protocolo contempla a transição para o próprio espaço de sono, respeitando as recomendações de sono seguro.'],
            ['Serve para bebês com menos de 6 meses?', 'O plano traz adaptações para essa fase, respeitando as mamadas noturnas que ainda são necessárias.'],
            ['Prematuro ou com alguma condição de saúde?', 'Converse com o pediatra antes de mudar a rotina. O protocolo traz as adaptações para aplicar com o aval dele.'],
            ['Como recebo o acesso?', 'Logo após a confirmação do pagamento, no seu e-mail. É digital: abra no celular, no tablet ou imprima.'],
            ['Tem mensalidade?', `Não. É um pagamento único de ${brl(preco)}.`],
          ].map(([q, a]) => (
            <details key={q} className="group cartao px-4 py-1">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 py-3 font-display text-[15.5px] font-extrabold text-noturno">
                {q}
                <ChevronDown size={18} className="shrink-0 text-noturno/40 transition group-open:rotate-180" />
              </summary>
              <p className="pb-3.5 text-[14.5px] leading-relaxed text-noturno/75">{a}</p>
            </details>
          ))}
        </div>
      </section>

      {/* 13 · Encerramento */}
      <section className="wrap mt-14 text-center">
        <Estrela className="mx-auto h-6 w-6" cor="#8E86C8" />
        <h2 className="mt-3 font-display text-[25px] font-black leading-tight text-noturno">
          Daqui a 7 noites você pode estar <span className="grifo">dormindo</span>. Ou ainda acordando às 3 da manhã.
        </h2>
        <p className="texto mt-3">Agora você sabe o que trava o sono dele e tem um plano para seguir. Seu filho merece noites tranquilas. E você também merece descansar.</p>
        <Comprar className="mt-6">Garantir meu plano por {brl(preco)}</Comprar>
        <Selos />
        <p className="mt-8 text-[11.5px] leading-snug text-noturno/45">
          Conteúdo educacional. Não substitui a orientação do pediatra. Siga sempre as recomendações de sono seguro. © {new Date().getFullYear()} {marca.nome} · {marca.suporte}
        </p>
      </section>

      <BarraPreco />
    </div>
  );
}

/** Pop-up de saída (aberto pelo Funil): última chamada com a oferta. */
export function PopupSaida({ fechar }: { fechar: () => void }) {
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === 'Escape' && fechar();
    document.addEventListener('keydown', esc);
    const antes = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', esc);
      document.body.style.overflow = antes;
    };
  }, [fechar]);
  return (
    <div className="fixed inset-0 z-[60] flex items-end justify-center bg-noturno-escuro/60 p-3 backdrop-blur-[2px] sm:items-center" onClick={fechar}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="saida-titulo"
        className="relative max-h-[94dvh] w-full max-w-[420px] animate-entra overflow-y-auto rounded-[28px] bg-creme shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative overflow-hidden bg-gradient-to-b from-noturno to-noturno-claro px-5 pb-6 pt-6 text-center text-white">
          <CeuNoturno />
          <button type="button" aria-label="Fechar" onClick={fechar} className="absolute right-3 top-3 z-10 grid h-9 w-9 place-items-center rounded-full text-white/70 hover:bg-white/10">
            <X size={20} />
          </button>
          <p className="relative rotulo text-lavanda">Espera!</p>
          <h3 id="saida-titulo" className="relative mt-1.5 font-display text-[23px] font-black leading-tight tracking-[-.015em]">
            Não deixe para outra madrugada o que pode começar <span className="text-lavanda">hoje à noite</span>
          </h3>
        </div>
        <div className="px-5 pb-6">
          <div className="mx-auto max-w-[300px]">
            <KitCompleto className="-mt-1" />
          </div>
          <p className="mt-3 text-center text-[15px] leading-relaxed text-noturno/75">
            O protocolo completo + 3 bônus sai de <s>{brl(precoDe)}</s> por <b className="text-sereno">{brl(preco)}</b> na condição de lançamento, com <b className="text-noturno">{garantiaDias} dias de garantia</b>.
          </p>
          <p className="mt-3 text-center text-[12.5px] font-semibold text-noturno/55">
            Condição de hoje termina em <Relogio />
          </p>
          <Comprar className="mt-4">Quero garantir meu plano agora</Comprar>
          <button type="button" onClick={fechar} className="mt-3 w-full py-2 text-center text-[13.5px] text-noturno/50 underline underline-offset-2">
            Não, prefiro continuar sem dormir
          </button>
        </div>
      </div>
    </div>
  );
}

function BarraPreco() {
  const [ver, setVer] = useState(false);
  useEffect(() => {
    const f = () => setVer(scrollY > 900);
    f();
    addEventListener('scroll', f, { passive: true });
    return () => removeEventListener('scroll', f);
  }, []);
  return (
    <div className={`fixed inset-x-0 bottom-0 z-30 border-t border-noturno/[.06] bg-white/95 py-2.5 backdrop-blur transition-transform duration-300 ${ver ? 'translate-y-0' : 'translate-y-full'}`}>
      <div className="wrap flex items-center gap-3">
        <div className="shrink-0">
          <p className="text-[11.5px] leading-none text-noturno/50">
            de <s>{brl(precoDe)}</s> por
          </p>
          <p className="font-display text-[22px] font-black leading-tight text-noturno">{brl(preco)}</p>
        </div>
        <Comprar className="!min-h-[50px] !px-3 !text-[14px]">Garantir meu plano</Comprar>
      </div>
    </div>
  );
}
