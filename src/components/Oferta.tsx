'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import { ArrowRight, BadgeCheck, Check, ChevronDown, Clock, Flame, Gift, Lock, Moon, ShieldCheck, Smartphone, Star, X, Zap } from 'lucide-react';
import { brl, checkout, depoimentos, depoimentosTeste, especialista, garantiaDias, marca, preco, precoDe, precoProximo, prova, valorBR } from '@/config/oferta';
import { diagnosticar, type Respostas } from '@/lib/quiz';
import { destinoCheckout, track } from '@/lib/tracking';
import { CapaBonus, CapaProtocolo, CelularProtocolo, KitCompleto } from './Capas';
import { CeuNoturno, Estrela, IconePerfil, Logo } from './Marca';

/* ============================== BOTÃO DE COMPRA ============================== */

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
  const h = String(Math.floor(s / 3600)).padStart(2, '0');
  const mi = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
  const se = String(s % 60).padStart(2, '0');
  return (
    <span className="font-display font-black tabular-nums">
      {h}:{mi}:{se}
    </span>
  );
}

function Preco({ escuro = false }: { escuro?: boolean }) {
  return (
    <div className="text-center">
      <p className={`text-[15px] ${escuro ? 'text-white/70' : 'text-noturno/60'}`}>
        de <s>{brl(precoDe)}</s> por apenas
      </p>
      <p className={`mt-1 font-display text-[64px] font-black leading-none tracking-[-.03em] ${escuro ? 'text-white' : 'text-noturno'}`}>
        <span className="mr-1 align-top text-[24px]">R$</span>
        {valorBR(preco)}
      </p>
      <p className={`mt-2 text-[13.5px] font-semibold ${escuro ? 'text-white/70' : 'text-noturno/60'}`}>pagamento único · sem mensalidade</p>
    </div>
  );
}

/** Barra do lote de lançamento: avança ao longo do dia (escassez do lote). */
function Lote({ escuro = false }: { escuro?: boolean }) {
  const [p, setP] = useState(78);
  useEffect(() => {
    const h = new Date().getHours() + new Date().getMinutes() / 60;
    setP(Math.min(96, Math.round(78 + h * 0.75)));
  }, []);
  return (
    <div className="mt-4">
      <div className={`flex items-center justify-between text-[12.5px] font-bold ${escuro ? 'text-white/80' : 'text-noturno/70'}`}>
        <span className="inline-flex items-center gap-1">
          <Flame size={13} className="text-alerta" /> Lote de lançamento
        </span>
        <span className="text-alerta">{p}% esgotado</span>
      </div>
      <div className={`mt-1.5 h-2 overflow-hidden rounded-full ${escuro ? 'bg-white/15' : 'bg-noturno/[.08]'}`}>
        <div className="h-full rounded-full bg-gradient-to-r from-ambar to-alerta transition-[width] duration-1000" style={{ width: `${p}%` }} />
      </div>
      <p className={`mt-1.5 text-[12px] ${escuro ? 'text-white/60' : 'text-noturno/55'}`}>
        Quando o lote acabar, o preço passa para <b>{brl(precoProximo)}</b> e os 3 bônus deixam de ser incluídos.
      </p>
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

/* ============================== TEXTOS POR PERFIL ============================== */

const SUB: Record<string, string> = {
  colo: 'Mesmo que hoje ele só durma no colo e acorde no segundo em que encosta no berço.',
  mama: 'Mesmo que hoje ele só durma mamando, e sem precisar parar de amamentar.',
  presenca: 'Mesmo que hoje ele só durma com você deitada ao lado ou dentro do quarto.',
  fragmentado: 'Mesmo que hoje ele acorde várias vezes e cada madrugada pareça não ter fim.',
};

const OBJ: Record<string, { t: string; d: string }> = {
  choro: { t: 'Não é preciso deixar seu bebê chorando sozinho', d: 'As mudanças são graduais e com acolhimento: você continua por perto em cada etapa.' },
  amamentar: { t: 'Não é preciso parar de amamentar', d: 'O método não exige desmame nem a retirada das mamadas que ele ainda precisa.' },
  abandono: { t: 'Ele não vai se sentir abandonado', d: 'A sua participação diminui aos poucos, no ritmo dele, sem tirar o acolhimento de uma vez.' },
  funcionar: { t: 'Serve para o perfil do seu filho', d: 'O plano tem trilhas para os 4 perfis de sono e adaptações por idade. Se precisar, você repete a etapa.' },
  dificil: { t: 'Não é preciso estudar por horas', d: 'É um plano de aplicação: um passo por noite, com checklist do que fazer. Você consulta no celular.' },
  frustrar: { t: 'Não é mais uma dica solta', d: 'Você segue uma sequência com começo, meio e fim, em vez de testar uma técnica diferente a cada noite.' },
  rotina: { t: 'Não é preciso ter uma rotina perfeita', d: 'As orientações se adaptam à realidade da sua família, inclusive se você não tem ajuda de madrugada.' },
  outros: { t: 'Não é preciso comprar mais nada', d: 'O protocolo principal já contém tudo o que você precisa para aplicar as 7 noites.' },
};

/* ============================== PÁGINA ============================== */

export function Oferta({ resp }: { resp: Respostas }) {
  const d = diagnosticar(resp);
  const medo = typeof resp.medo === 'string' ? resp.medo : 'choro';
  const objecoes = [OBJ[medo] || OBJ.choro, ...['choro', 'amamentar', 'dificil', 'rotina', 'outros'].filter((k) => k !== medo).map((k) => OBJ[k])].slice(0, 5);

  return (
    <div className="pb-24">
      {/* Faixa de condição do dia */}
      <div className="bg-alerta-escuro py-2 text-center text-[12.5px] font-semibold text-white">
        <Clock size={13} className="mr-1 inline -translate-y-px" /> {brl(preco)} + 3 bônus só hoje · termina em <Relogio />
      </div>

      {/* 1 · Topo */}
      <section className="relative overflow-hidden bg-gradient-to-b from-lavanda-bg via-creme to-creme pb-10 pt-5">
        <div className="wrap">
          <div className="flex justify-center">
            <Logo tamanho={32} />
          </div>
          <div className="mt-5 flex justify-center">
            <span className="inline-flex items-center gap-2 rounded-full bg-white px-3.5 py-1.5 text-[12.5px] font-bold text-sereno shadow-cartao">
              <IconePerfil perfil={d.perfil} className="h-4 w-4" /> Plano indicado para o perfil {d.p.nome.replace('Sono ', '')}
            </span>
          </div>
          <h1 className="mt-4 text-center font-display text-[29px] font-black leading-[1.1] tracking-[-.02em] text-noturno sm:text-[33px]">
            Em 7 noites, {d.maior ? 'seu filho' : 'seu bebê'} dormindo <span className="grifo">no próprio berço</span>. E você dormindo a noite inteira de novo.
          </h1>
          <p className="mx-auto mt-3 max-w-[440px] text-center text-[16px] leading-relaxed text-noturno/75">
            O <b className="text-noturno">Protocolo Berço em 7 Noites</b> é o passo a passo, noite por noite, para quebrar o Ciclo de Dependência do Sono. {SUB[d.perfil]} Sem deixá-lo chorando sozinho.
          </p>
          <KitCompleto className="mt-7" />
          <div id="preco" className="cartao mx-auto mt-7 max-w-[440px] scroll-mt-6 px-5 pb-6 pt-5">
            <p className="text-center font-display text-[14px] font-black uppercase tracking-[.1em] text-sereno">Protocolo completo + 3 bônus</p>
            <div className="mt-2">
              <Preco />
            </div>
            <Comprar className="mt-5" />
            <Lote />
            <Selos />
          </div>
        </div>
      </section>

      {/* 2 · Por que esse plano */}
      <section className="wrap mt-4">
        <h2 className="titulo text-center">Por que esse plano foi indicado para vocês?</h2>
        <div className="cartao mt-5 p-5">
          <p className="texto">
            Pelas suas respostas, a principal dificuldade no sono {d.maior ? 'do seu filho' : 'do seu bebê'} está ligada à <b className="text-noturno">{d.p.curto}</b>: {d.p.problema}.
          </p>
          <p className="texto mt-3">
            Por isso, o protocolo traz uma trilha específica para trabalhar <b className="text-noturno">{d.p.foco}</b>, dentro de uma sequência gradual e organizada.
          </p>
          <p className="mt-4 rounded-xl bg-salvia-bg px-4 py-3 font-display text-[16px] font-extrabold leading-snug text-noturno">Chega de testar uma técnica diferente a cada noite. A partir de hoje, você tem a ordem exata do que fazer.</p>
        </div>
      </section>

      {/* 3 · Antes e depois */}
      <section className="wrap mt-12">
        <h2 className="titulo text-center">Daqui a 7 noites, a sua casa pode estar assim</h2>
        <div className="mt-5 grid gap-3 sm:grid-cols-2">
          <div className="rounded-[22px] bg-alerta-claro/70 p-5">
            <p className="font-display text-[15px] font-black uppercase tracking-[.08em] text-alerta-escuro">Hoje</p>
            <ul className="mt-3 space-y-2.5">
              {['Horas tentando fazê-lo dormir', 'Acordar várias vezes de madrugada', 'Repetir tudo a cada despertar', 'Não conseguir sair do quarto', 'Acordar cansada e sem paciência', 'Não saber o que fazer quando sai do controle'].map((t) => (
                <li key={t} className="flex gap-2 text-[14.5px] leading-snug text-noturno/85">
                  <X size={17} className="mt-0.5 shrink-0 text-alerta" strokeWidth={3} /> {t}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-[22px] bg-salvia-bg p-5">
            <p className="font-display text-[15px] font-black uppercase tracking-[.08em] text-sereno">Com o protocolo</p>
            <ul className="mt-3 space-y-2.5">
              {['Colocá-lo no berço com tranquilidade', 'Períodos de sono mais longos e previsíveis', 'Menos dependência de colo e embalo', 'Momentos de descanso de volta', 'Mais energia e paciência durante o dia', 'Saber exatamente o que fazer em cada etapa'].map((t) => (
                <li key={t} className="flex gap-2 text-[14.5px] leading-snug text-noturno/85">
                  <Check size={17} className="mt-0.5 shrink-0 text-sereno" strokeWidth={3} /> {t}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 4 · As 7 noites */}
      <section className="relative mt-12 overflow-hidden bg-noturno py-11 text-white">
        <CeuNoturno />
        <div className="wrap relative">
          <p className="rotulo text-center text-lavanda">Preparar → Transferir → Consolidar</p>
          <h2 className="mt-2 text-center font-display text-[25px] font-black leading-tight">Você sabe exatamente o que fazer em cada noite</h2>
          <div className="mt-7 space-y-2.5">
            {[
              ['1', 'Preparar', 'Identifique o padrão de sono dele'],
              ['2', 'Preparar', 'Prepare o ambiente e o berço'],
              ['3', 'Preparar', 'Construa a sequência de adormecimento'],
              ['4', 'Transferir', 'Inicie a transição gradual para o berço'],
              ['5', 'Transferir', 'Trabalhe a autonomia, com você por perto'],
              ['6', 'Consolidar', 'Organize os despertares da madrugada'],
              ['7', 'Consolidar', 'Consolide os avanços e planeje a continuidade'],
            ].map(([n, et, t]) => (
              <div key={n} className="flex items-center gap-3 rounded-2xl bg-white/[.07] px-3.5 py-3">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-lavanda font-display text-[12px] font-black leading-none text-noturno">
                  <span className="text-center">
                    NOITE
                    <br />
                    <span className="text-[17px]">{n}</span>
                  </span>
                </span>
                <div>
                  <p className="text-[11.5px] font-bold uppercase tracking-[.12em] text-lavanda/80">{et}</p>
                  <p className="text-[15px] font-semibold leading-snug">{t}</p>
                </div>
              </div>
            ))}
          </div>
          <p className="mt-5 text-center text-[14.5px] leading-relaxed text-white/80">Não é um curso para estudar antes de começar. Você abre no celular, lê o passo da noite em 5 minutos e aplica.</p>
        </div>
      </section>

      {/* 5 · Por dentro */}
      <section className="wrap mt-12">
        <h2 className="titulo text-center">Veja como é o seu plano por dentro</h2>
        <div className="mt-6 grid grid-cols-[42%_1fr] items-center gap-4">
          <CelularProtocolo />
          <ul className="space-y-2.5">
            {['O objetivo de cada noite', 'Instruções práticas, passo a passo', 'Checklist de aplicação', 'Erros comuns e como evitar', 'Adaptações para o seu perfil', 'O que fazer se ele chorar', 'Quando repetir a etapa'].map((t) => (
              <li key={t} className="flex gap-2 text-[14px] font-semibold leading-snug text-noturno">
                <Check size={16} className="mt-0.5 shrink-0 text-sereno" strokeWidth={3} /> {t}
              </li>
            ))}
          </ul>
        </div>
        <p className="mt-5 flex items-center justify-center gap-2 text-center text-[13.5px] text-noturno/60">
          <Smartphone size={15} /> PDF para consultar no celular, inclusive às 3 da manhã.
        </p>
      </section>

      {/* 6 · Para quem é */}
      <section className="wrap mt-12">
        <h2 className="titulo text-center">Para quem é o Protocolo Berço em 7 Noites</h2>
        <div className="mt-5 grid grid-cols-2 gap-2.5">
          {['Bebês que só dormem no colo', 'Acordam ao serem colocados no berço', 'Precisam mamar para adormecer', 'Exigem a mãe presente o tempo todo', 'Acordam várias vezes de madrugada', 'Rotina de sono desorganizada', 'Demoram horas para pegar no sono', 'Pais que querem um caminho gentil'].map((t) => (
            <div key={t} className="flex items-start gap-2 rounded-2xl bg-white px-3 py-3 text-[13.5px] font-semibold leading-snug text-noturno shadow-cartao">
              <Moon size={15} className="mt-0.5 shrink-0 text-lavanda-forte" /> {t}
            </div>
          ))}
        </div>
        <p className="mt-4 text-center text-[13.5px] text-noturno/60">Indicado para bebês a partir de 6 meses até crianças de 3 anos, com adaptações para os menores.</p>
      </section>

      {/* 7 · Entregáveis */}
      <section className="mt-12 bg-white py-11">
        <div className="wrap">
          <p className="rotulo text-center text-sereno">Tudo o que você recebe hoje</p>
          <h2 className="titulo mt-2 text-center">Protocolo completo + 3 bônus que saem do ar no fim do lote</h2>
          <div className="mt-6 space-y-3">
            <div className="flex gap-4 rounded-[22px] bg-lavanda-bg p-4">
              <div className="w-[84px] shrink-0">
                <CapaProtocolo />
              </div>
              <div>
                <p className="font-display text-[17px] font-black leading-tight text-noturno">Protocolo Berço em 7 Noites</p>
                <p className="mt-1 text-[13.5px] leading-snug text-noturno/75">As 7 noites de aplicação, instruções práticas, trilhas para os 4 perfis, adaptações por idade e checklists.</p>
                <p className="mt-1.5 text-[12.5px] font-bold text-noturno/45">Valor de referência: R$ 47</p>
              </div>
            </div>
            {[
              { tipo: 'diario' as const, t: 'Diário das 7 Noites', d: 'Registre horários, despertares e avanços. Ver a melhora no papel dá força para não desistir.', v: 'R$ 14,90' },
              { tipo: 'checklist' as const, t: 'Checklist do Quarto Perfeito', d: 'Luz, temperatura, sons e um berço seguro, revisados em 5 minutos.', v: 'R$ 9,90' },
              { tipo: 'mapa' as const, t: 'Mapa do Sono por Idade', d: 'Quanto e como o seu filho precisa dormir em cada fase, num guia de consulta rápida.', v: 'R$ 19,90' },
            ].map((b, k) => (
              <div key={b.t} className="flex gap-4 rounded-[22px] bg-creme p-4">
                <div className="w-[84px] shrink-0">
                  <CapaBonus tipo={b.tipo} />
                </div>
                <div>
                  <p className="inline-flex items-center gap-1 rounded-full bg-sereno px-2 py-0.5 font-display text-[10.5px] font-black uppercase tracking-[.1em] text-white">
                    <Gift size={11} /> Bônus {k + 1}
                  </p>
                  <p className="mt-1 font-display text-[16.5px] font-black leading-tight text-noturno">{b.t}</p>
                  <p className="mt-1 text-[13.5px] leading-snug text-noturno/75">{b.d}</p>
                  <p className="mt-1.5 text-[12.5px] font-bold text-noturno/45">
                    <s>{b.v}</s> · <span className="text-sereno">grátis só neste lote</span>
                  </p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6 rounded-[22px] border-2 border-dashed border-sereno/40 p-5">
            <Preco />
            <Comprar className="mt-5" />
            <Lote />
            <Selos />
          </div>
        </div>
      </section>

      {/* 8 · Depoimentos */}
      <section className="wrap mt-12">
        <div className="flex items-center justify-center gap-1 text-ambar">
          {[0, 1, 2, 3, 4].map((k) => (
            <Star key={k} size={18} fill="currentColor" strokeWidth={0} />
          ))}
        </div>
        <h2 className="titulo mt-2 text-center">Mães que também viviam madrugadas intermináveis</h2>
        <p className="mt-2 text-center text-[14px] text-noturno/60">
          {prova.nota} de nota · mais de {prova.maes} mães já aplicaram
        </p>
        <div className="mt-6 space-y-3 rounded-[26px] bg-[#E9E2D6] p-3.5">
          {depoimentos.map((x) => (
            <div key={x.nome} className="relative max-w-[92%] rounded-[16px] rounded-tl-[4px] bg-white px-3.5 pb-2 pt-2.5 shadow-sm">
              <p className="font-display text-[13px] font-extrabold text-sereno">
                {x.nome} <span className="font-sans text-[11.5px] font-medium text-noturno/45">· {x.idade}</span>
              </p>
              <p className="mt-0.5 text-[14.5px] leading-snug text-noturno">{x.txt}</p>
              <p className="mt-1 text-right text-[10.5px] text-noturno/40">
                {x.hora} <span className="text-[#53BDEB]">✓✓</span>
              </p>
            </div>
          ))}
        </div>
        {depoimentosTeste && <p className="mt-2 text-center text-[11px] text-noturno/40">Mensagens ilustrativas de aplicação do protocolo.</p>}
      </section>

      {/* 9 · Quem criou */}
      <section className="wrap mt-12">
        <div className="cartao overflow-hidden">
          <div className="relative aspect-[4/3] bg-gradient-to-br from-lavanda to-lavanda-forte">
            {especialista.fotoFamilia ? (
              <Image src={especialista.fotoFamilia} alt={especialista.nome} fill sizes="520px" className="object-cover" />
            ) : (
              <div className="absolute inset-0 grid place-items-center">
                <span className="grid h-28 w-28 place-items-center rounded-full bg-white/25 font-display text-[44px] font-black text-white">HP</span>
              </div>
            )}
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noturno/85 to-transparent px-5 pb-4 pt-12 text-white">
              <p className="font-display text-[22px] font-black">{especialista.nome}</p>
              <p className="text-[13.5px] text-lavanda">{especialista.papel}</p>
            </div>
          </div>
          <div className="space-y-3 px-5 py-5">
            {especialista.historia.map((p) => (
              <p key={p.slice(0, 20)} className="text-[15px] leading-relaxed text-noturno/80">
                {p}
              </p>
            ))}
            <div className="grid grid-cols-3 gap-2 pt-2 text-center">
              {[
                [`+${prova.maes}`, 'mães aplicaram'],
                ['3', 'filhos'],
                ['7', 'noites de plano'],
              ].map(([n, t]) => (
                <div key={t} className="rounded-xl bg-lavanda-bg py-3">
                  <p className="font-display text-[19px] font-black text-noturno">{n}</p>
                  <p className="text-[11.5px] font-semibold text-noturno/60">{t}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 10 · Objeções */}
      <section className="wrap mt-12">
        <h2 className="titulo text-center">Fique tranquila</h2>
        <div className="mt-5 space-y-2.5">
          {objecoes.map((o) => (
            <div key={o.t} className="flex gap-3 rounded-2xl bg-white px-4 py-3.5 shadow-cartao">
              <BadgeCheck size={22} className="mt-0.5 shrink-0 text-sereno" />
              <div>
                <p className="font-display text-[16px] font-extrabold leading-tight text-noturno">{o.t}</p>
                <p className="mt-0.5 text-[14px] leading-snug text-noturno/70">{o.d}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 11 · Oferta final */}
      <section className="relative mt-12 overflow-hidden bg-gradient-to-b from-noturno to-noturno-escuro py-11 text-white">
        <CeuNoturno />
        <div className="wrap relative">
          <h2 className="text-center font-display text-[25px] font-black leading-tight">Ou você muda esse padrão agora, ou ele continua decidindo as suas noites</h2>
          <p className="mx-auto mt-3 max-w-[420px] text-center text-[15px] leading-relaxed text-white/80">Por menos que uma lata de fórmula, você recebe o plano completo, noite por noite, para aplicar hoje mesmo.</p>
          <ul className="mx-auto mt-6 max-w-[380px] space-y-2">
            {['Protocolo Berço em 7 Noites', 'Método das 3 Transições do Sono', 'Trilhas para os 4 perfis de sono', 'Adaptações por faixa etária', 'Bônus: Diário das 7 Noites', 'Bônus: Checklist do Quarto Perfeito', 'Bônus: Mapa do Sono por Idade'].map((t) => (
              <li key={t} className="flex items-center gap-2.5 text-[15px] font-semibold">
                <span className="grid h-5 w-5 shrink-0 place-items-center rounded-full bg-salvia text-noturno">
                  <Check size={13} strokeWidth={3.5} />
                </span>
                {t}
              </li>
            ))}
          </ul>
          <div className="mt-7 rounded-[24px] bg-white/[.07] px-5 pb-6 pt-5 ring-1 ring-white/10">
            <Preco escuro />
            <Comprar className="mt-5">Garantir minhas noites de volta</Comprar>
            <Lote escuro />
            <Selos escuro />
          </div>
        </div>
      </section>

      {/* 12 · Garantia */}
      <section className="wrap mt-12">
        <div className="flex flex-col items-center rounded-[26px] bg-salvia-bg px-5 py-7 text-center">
          <div className="relative grid h-24 w-24 place-items-center rounded-full bg-sereno text-white shadow-suave">
            <ShieldCheck size={40} />
            <span className="absolute -bottom-2 rounded-full bg-white px-2.5 py-0.5 font-display text-[12px] font-black text-sereno shadow">{garantiaDias} DIAS</span>
          </div>
          <h2 className="titulo mt-5 text-[23px]">Funciona para vocês ou seu dinheiro de volta</h2>
          <p className="texto mt-3">
            Aplique as 7 noites. Se você não sentir diferença no sono dele, ou simplesmente decidir que não é para vocês, peça o reembolso em até {garantiaDias} dias e devolvemos 100% do valor. Sem perguntas. O risco é todo nosso.
          </p>
          <Comprar className="mt-6">Garantir meu plano sem risco</Comprar>
        </div>
      </section>

      {/* 13 · FAQ */}
      <section className="wrap mt-12">
        <h2 className="titulo text-center">Perguntas frequentes</h2>
        <div className="mt-5 space-y-2.5">
          {[
            ['Meu bebê só dorme no colo. Serve para mim?', 'Sim. O protocolo tem uma trilha específica para a transição gradual do colo para o berço.'],
            ['Vou precisar deixar meu bebê chorando sozinho?', 'Não. A metodologia trabalha com mudanças graduais e acolhimento. Isso não significa ausência total de choro, mas você nunca vai deixá-lo sozinho chorando.'],
            ['Preciso parar de amamentar?', 'Não. O protocolo não exige desmame nem a retirada das mamadas que ele ainda precisa.'],
            ['Em quanto tempo vou ver resultado?', 'O plano organiza as 7 primeiras noites de aplicação. Muitas mães percebem mudanças já nos primeiros dias, mas o ritmo depende da idade e da resposta de cada criança.'],
            ['Meu bebê dorme na minha cama. Posso aplicar?', 'Sim. O protocolo contempla a transição para o próprio espaço de sono, respeitando as recomendações de sono seguro.'],
            ['Serve para recém-nascidos?', 'Bebês com menos de 6 meses têm necessidades próprias de alimentação e sono. O plano traz adaptações para essa fase, sem a promessa de eliminar despertares que ainda são necessários.'],
            ['Meu bebê nasceu prematuro ou tem alguma condição de saúde. Posso aplicar?', 'Converse com o pediatra antes de mudar a rotina. O protocolo traz as adaptações para aplicar com o aval dele e respeita as mamadas noturnas necessárias para a idade.'],
            ['Como recebo o acesso?', 'Logo após a confirmação do pagamento você recebe o acesso no seu e-mail. É digital: abra no celular, no tablet ou imprima.'],
            ['Tem mensalidade?', `Não. É um pagamento único de ${brl(preco)} neste lote. Depois, o valor passa para ${brl(precoProximo)}.`],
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

      {/* 14 · Encerramento */}
      <section className="wrap mt-12 text-center">
        <Estrela className="mx-auto h-6 w-6" cor="#8E86C8" />
        <h2 className="titulo mt-3">Daqui a 7 noites você pode estar dormindo. Ou ainda acordando às 3 da manhã.</h2>
        <p className="texto mt-3">Você já sabe o que está travando o sono dele. A única diferença entre as duas noites é a decisão que você toma agora. Seu filho merece noites tranquilas, e você merece descansar.</p>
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
