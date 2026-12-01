'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Bath, BedDouble, Check, ClipboardCheck, Fingerprint, Heart, Lock, Moon, Search, Star, Tv, UtensilsCrossed } from 'lucide-react';
import { IDADES, P, PASSOS, perfilDe, PERFIS, type Op, type Passo, type Respostas } from '@/lib/quiz';
import { especialista, imagens, prova } from '@/config/oferta';
import { track, trackCustom } from '@/lib/tracking';
import { CeuNoturno, Estrela, LuaBebe, Logo } from './Marca';
import { Icone } from './Icone';
import { Diagnostico } from './Diagnostico';
import { Oferta } from './Oferta';

type Tela = Passo | 'analise' | 'resultado' | 'oferta';
const TELAS: Tela[] = [...PASSOS, 'analise', 'resultado', 'oferta'];

const ler = (k: string) => {
  try {
    return sessionStorage.getItem(k);
  } catch {
    return null;
  }
};
const gravar = (k: string, v: string) => {
  try {
    sessionStorage.setItem(k, v);
  } catch {
    /* modo privado */
  }
};

export function Funil() {
  const [tela, setTela] = useState<Tela>('q:idade');
  const [resp, setResp] = useState<Respostas>({});
  const telaRef = useRef(tela);
  telaRef.current = tela;

  useEffect(() => {
    const r = ler('nds:resp');
    if (r) setResp(JSON.parse(r));
    const doEndereco = (): Tela => {
      const h = decodeURIComponent(location.hash.slice(1)) as Tela;
      if (!TELAS.includes(h)) return 'q:idade';
      return h === 'analise' ? 'resultado' : h;
    };
    if (location.hash) setTela(doEndereco());
    const voltar = () => {
      setTela(doEndereco());
      scrollTo({ top: 0 });
    };
    addEventListener('popstate', voltar);
    return () => removeEventListener('popstate', voltar);
  }, []);

  const ir = useCallback((t: Tela, substituir = false) => {
    setTela(t);
    const url = t === 'q:idade' ? location.pathname + location.search : `#${t}`;
    if (substituir) history.replaceState(history.state, '', url);
    else history.pushState(history.state, '', url);
    scrollTo({ top: 0 });
    const i = TELAS.indexOf(t);
    if (i <= PASSOS.length) trackCustom('QuizEtapa', { etapa: i + 1 });
    if (t === 'resultado') trackCustom('QuizConcluido');
    if (t === 'oferta') track('ViewContent', { content_name: 'Protocolo Berço em 7 Noites' });
  }, []);

  const proximo = useCallback(() => {
    const i = TELAS.indexOf(telaRef.current);
    ir(TELAS[Math.min(i + 1, TELAS.length - 1)]);
  }, [ir]);

  const responder = (id: string, v: string | string[], avancar = true) => {
    const novo = { ...resp, [id]: v };
    setResp(novo);
    gravar('nds:resp', JSON.stringify(novo));
    if (id === 'idade') trackCustom('QuizInicio');
    if (avancar) setTimeout(proximo, 320);
  };

  const i = TELAS.indexOf(tela);
  const progresso = Math.min(100, Math.round(((i + 1) / (PASSOS.length + 1)) * 100));
  const noQuiz = i < PASSOS.length;

  return (
    <div className="relative flex min-h-dvh flex-col overflow-x-clip">
      {noQuiz && <Topo progresso={progresso} voltar={i > 0 ? () => history.back() : undefined} />}
      <main key={tela} className="flex-1 animate-entra">
        {tela === 'q:idade' && <Idade valor={resp.idade as string} escolher={(v) => responder('idade', v)} />}
        {tela.startsWith('q:') && tela !== 'q:idade' && <PerguntaTela id={tela.slice(2)} resp={resp} responder={responder} seguir={proximo} />}
        {tela === 't:prova' && <TelaProva seguir={proximo} />}
        {tela === 't:limite' && <TelaLimite seguir={proximo} />}
        {tela === 't:imagine' && <TelaImagine seguir={proximo} />}
        {tela === 't:ciclo' && <TelaCiclo resp={resp} seguir={proximo} />}
        {tela === 't:transicoes' && <TelaTransicoes seguir={proximo} />}
        {tela === 'analise' && <Analise fim={() => ir('resultado', true)} />}
        {tela === 'resultado' && <Diagnostico resp={resp} seguir={() => ir('oferta')} />}
        {tela === 'oferta' && <Oferta resp={resp} />}
      </main>
    </div>
  );
}

/* ============================== MOLDURA ============================== */

function Topo({ progresso, voltar }: { progresso: number; voltar?: () => void }) {
  return (
    <header className="sticky top-0 z-30 bg-creme/90 backdrop-blur-md">
      <div className="wrap flex h-[58px] items-center">
        <div className="w-10">
          {voltar && (
            <button type="button" aria-label="Voltar" onClick={voltar} className="-ml-2 grid h-10 w-10 place-items-center rounded-full text-noturno/70 transition hover:bg-noturno/5">
              <ArrowLeft size={21} />
            </button>
          )}
        </div>
        <div className="flex flex-1 justify-center">
          <Logo tamanho={30} />
        </div>
        <div className="w-10" />
      </div>
      <div className="wrap pb-2">
        <div className="h-[5px] overflow-hidden rounded-full bg-noturno/[.08]">
          <div className="h-full rounded-full bg-gradient-to-r from-lavanda-forte to-sereno transition-[width] duration-700 ease-out" style={{ width: `${progresso}%` }} />
        </div>
      </div>
    </header>
  );
}

function Botao({ children, onClick, disabled, className = '' }: { children: React.ReactNode; onClick: () => void; disabled?: boolean; className?: string }) {
  return (
    <button type="button" onClick={onClick} disabled={disabled} className={`btn-cta btn-brilho ${className}`}>
      <span className="relative z-10">{children}</span>
      <ArrowRight size={20} strokeWidth={2.6} className="relative z-10 shrink-0" />
    </button>
  );
}

/* ============================== PERGUNTAS ============================== */

function Idade({ valor, escolher }: { valor?: string; escolher: (v: string) => void }) {
  const fundos = ['from-lavanda-claro to-lavanda', 'from-salvia-claro to-salvia', 'from-[#EFE6F7] to-lavanda-forte/60', 'from-ambar-claro to-[#F3D39B]'];
  const nPerguntas = PASSOS.filter((x) => x.startsWith('q:')).length;
  return (
    <div className="pb-10">
      <section className="relative overflow-hidden bg-gradient-to-b from-lavanda-bg to-creme pb-5 pt-3">
        <Estrela className="absolute left-[8%] top-6 h-3 w-3 animate-cintila" cor="#B8B9DB" />
        <Estrela className="absolute right-[10%] top-14 h-2.5 w-2.5 animate-cintila [animation-delay:1s]" cor="#B8B9DB" />
        <div className="wrap relative text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-noturno px-3.5 py-1.5 font-display text-[11.5px] font-extrabold uppercase tracking-[.14em] text-white shadow-suave">
            <ClipboardCheck size={14} className="text-lavanda" /> Teste do Sono Infantil
          </span>
          <h1 className="mt-4 font-display text-[29px] font-black leading-[1.08] tracking-[-.02em] text-noturno sm:text-[33px]">
            Descubra por que seu bebê <span className="grifo">não dorme a noite toda</span>
          </h1>
          <p className="mx-auto mt-3 max-w-[420px] text-[16px] leading-snug text-noturno/75">
            {nPerguntas} perguntas rápidas. No final, você recebe o seu <b className="text-noturno">diagnóstico do sono</b> com o plano de 7 noites indicado para vocês.
          </p>
          <ul className="mx-auto mt-5 grid max-w-[420px] grid-cols-3 gap-2">
            {[
              { I: Fingerprint, t: 'O perfil de sono dele' },
              { I: Search, t: 'O que causa os despertares' },
              { I: Moon, t: 'Seu plano de 7 noites' },
            ].map(({ I, t }) => (
              <li key={t} className="flex flex-col items-center gap-1 rounded-2xl bg-white/80 px-1.5 py-2.5 shadow-cartao ring-1 ring-noturno/[.05]">
                <span className="grid h-8 w-8 place-items-center rounded-full bg-lavanda-bg text-lavanda-forte">
                  <I size={16} strokeWidth={1.8} />
                </span>
                <span className="text-[11.5px] font-semibold leading-tight text-noturno/80">{t}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="wrap">
        <p className="text-center font-display text-[18px] font-extrabold text-noturno">
          <span className="text-lavanda-forte">Para começar:</span> qual é a idade do seu filho?
        </p>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {IDADES.map((o, k) => {
            const img = imagens.idade[o.v];
            const sel = valor === o.v;
            return (
              <button
                key={o.v}
                type="button"
                onClick={() => escolher(o.v)}
                className={`group relative overflow-hidden rounded-[20px] text-left shadow-cartao ring-2 transition active:scale-[.98] ${sel ? 'ring-sereno' : 'ring-transparent hover:ring-lavanda'}`}
              >
                <div className={`relative aspect-[4/3] bg-gradient-to-br ${fundos[k]}`}>
                  {img ? (
                    <Image src={img} alt="" fill sizes="(max-width: 520px) 50vw, 240px" className="object-cover transition duration-500 group-hover:scale-105" priority={k < 2} />
                  ) : (
                    <>
                      <Estrela className="absolute right-4 top-3.5 h-3 w-3 opacity-80" cor="#FFFFFF" />
                      <Estrela className="absolute left-5 top-8 h-2 w-2 opacity-60" cor="#FFFFFF" />
                      <span className="absolute inset-0 grid place-items-center font-display text-[30px] font-black tracking-[-.02em] text-white/95 drop-shadow-[0_2px_10px_rgba(52,59,96,.18)] transition duration-300 group-hover:scale-105">{o.n}</span>
                    </>
                  )}
                </div>
                <div className="flex items-center justify-between gap-2 bg-white px-3.5 py-3">
                  <span className="font-display text-[15.5px] font-extrabold leading-tight text-noturno">{o.t}</span>
                  <span className={`grid h-5 w-5 shrink-0 place-items-center rounded-full border-2 ${sel ? 'border-sereno bg-sereno text-white' : 'border-noturno/25'}`}>{sel && <Check size={12} strokeWidth={3.5} />}</span>
                </div>
              </button>
            );
          })}
        </div>
        <div className="mt-5 flex items-center justify-center gap-2 text-[13px] text-noturno/60">
          <span className="flex text-ambar">
            {[0, 1, 2, 3, 4].map((k) => (
              <Star key={k} size={13} fill="currentColor" strokeWidth={0} />
            ))}
          </span>
          <span>
            <b className="text-noturno/80">{prova.maes}</b> mães já fizeram o teste
          </span>
        </div>
        <p className="mt-1.5 flex items-center justify-center gap-1.5 text-center text-[12.5px] text-noturno/50">
          <Lock size={12} /> Gratuito e anônimo · cerca de 2 minutos
        </p>
      </section>
    </div>
  );
}

function PerguntaTela({ id, resp, responder, seguir }: { id: string; resp: Respostas; responder: (id: string, v: string | string[], avancar?: boolean) => void; seguir: () => void }) {
  const q = P[id];
  const multi = !!q.multi;
  const atual = resp[id];
  const marcados = Array.isArray(atual) ? atual : [];
  const alternar = (o: Op) => {
    const novo = marcados.includes(o.v) ? marcados.filter((x) => x !== o.v) : [...marcados, o.v];
    responder(id, novo, false);
  };
  return (
    <div className="wrap pb-28 pt-5">
      <h2 className="titulo text-center">{q.titulo}</h2>
      {q.sub && <p className="mt-2 text-center text-[14.5px] text-noturno/60">{q.sub}</p>}
      <div className="mt-6 space-y-2.5">
        {q.ops.map((o) => {
          const sel = multi ? marcados.includes(o.v) : atual === o.v;
          return (
            <button
              key={o.v}
              type="button"
              onClick={() => (multi ? alternar(o) : q.cta ? responder(id, o.v, false) : responder(id, o.v))}
              className={`flex w-full items-center gap-3.5 rounded-2xl border-2 bg-white px-4 py-3.5 text-left shadow-cartao transition active:scale-[.99] ${sel ? 'border-sereno bg-salvia-bg' : 'border-transparent hover:border-lavanda'}`}
            >
              <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-full transition ${sel ? 'bg-white text-sereno' : 'bg-lavanda-bg text-lavanda-forte'}`}>
                {o.n ? <span className="font-display text-[14px] font-black tabular-nums">{o.n}</span> : <Icone nome={o.i} size={19} />}
              </span>
              <span className="flex-1 text-[15.5px] font-semibold leading-snug text-noturno">{o.t}</span>
              {multi ? (
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-md border-2 ${sel ? 'border-sereno bg-sereno text-white' : 'border-noturno/20'}`}>{sel && <Check size={14} strokeWidth={3.5} />}</span>
              ) : (
                <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${sel ? 'border-sereno bg-sereno text-white' : 'border-noturno/20'}`}>{sel && <Check size={13} strokeWidth={3.5} />}</span>
              )}
            </button>
          );
        })}
      </div>
      {(multi || q.cta) && (
        <div className="fixed inset-x-0 bottom-0 z-20 bg-gradient-to-t from-creme via-creme to-creme/0 pb-5 pt-6">
          <div className="wrap">
            <Botao onClick={seguir} disabled={multi ? marcados.length === 0 : !atual}>
              {q.cta || 'Continuar'}
            </Botao>
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================== TELAS DE TRANSIÇÃO ============================== */

function Avatar({ tamanho = 64 }: { tamanho?: number }) {
  return especialista.foto ? (
    <Image src={especialista.foto} alt={especialista.nome} width={tamanho} height={tamanho} className="rounded-full object-cover ring-4 ring-white" style={{ width: tamanho, height: tamanho }} />
  ) : (
    <span className="grid place-items-center rounded-full bg-gradient-to-br from-lavanda to-lavanda-forte font-display font-black text-white ring-4 ring-white" style={{ width: tamanho, height: tamanho, fontSize: tamanho * 0.36 }}>
      {especialista.nome.split(' ').map((p) => p[0]).join('')}
    </span>
  );
}

function TelaProva({ seguir }: { seguir: () => void }) {
  return (
    <div className="wrap pb-10 pt-5">
      <p className="text-center font-display text-[15px] font-extrabold text-noturno/70">Você está em boas mãos</p>
      <div className="relative mt-3 overflow-hidden rounded-[26px] bg-noturno text-white shadow-suave">
        <div className="relative aspect-[4/3]">
          {especialista.fotoDestaque || especialista.foto ? (
            <Image src={especialista.fotoDestaque || especialista.foto} alt={especialista.nome} fill sizes="520px" className="object-cover object-[50%_25%]" priority />
          ) : (
            <>
              <CeuNoturno />
              <LuaBebe className="absolute left-1/2 top-[38%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 animate-flutua" />
            </>
          )}
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noturno via-noturno/70 to-transparent px-5 pb-4 pt-16">
            <p className="font-display text-[22px] font-black leading-tight">{especialista.nome}</p>
            <p className="text-[13.5px] font-semibold text-lavanda">{especialista.papel}</p>
          </div>
        </div>
        <div className="relative px-5 pb-6 pt-4">
          <p className="text-[15.5px] leading-relaxed text-white/90">
            “Minha filha <b className="text-white">só dormia no colo, por 14 meses</b>. Quando entendi que o problema era a <b className="text-white">ordem das mudanças</b>, ela aceitou o berço em uma semana. É esse caminho que você vai receber no final do teste.”
          </p>
          <div className="mt-4 grid grid-cols-3 gap-2 border-t border-white/10 pt-4 text-center">
            {especialista.credenciais.map((c) => (
              <div key={c.n}>
                <p className="font-display text-[18px] font-black leading-none text-lavanda">{c.n}</p>
                <p className="mt-1 text-[11px] leading-tight text-white/65">{c.t}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-4 flex items-center justify-center gap-1.5 text-ambar">
        {[0, 1, 2, 3, 4].map((k) => (
          <Star key={k} size={16} fill="currentColor" strokeWidth={0} />
        ))}
        <span className="ml-1 text-[13.5px] font-semibold text-noturno/70">
          {prova.nota} · {prova.avaliacoes} avaliações de mães
        </span>
      </div>
      <Botao onClick={seguir} className="mt-6">
        Continuar meu teste
      </Botao>
    </div>
  );
}

function TelaLimite({ seguir }: { seguir: () => void }) {
  return (
    <div className="wrap pb-10 pt-5">
      <div className="relative overflow-hidden rounded-[26px] bg-gradient-to-b from-noturno-escuro to-noturno px-6 pb-7 pt-8 text-center text-white">
        <CeuNoturno />
        {imagens.noite ? <Image src={imagens.noite} alt="" fill sizes="520px" className="object-cover opacity-50" /> : null}
        {imagens.noite ? <div className="absolute inset-0 bg-gradient-to-t from-noturno-escuro via-noturno-escuro/60 to-noturno-escuro/20" /> : null}
        <p className="relative font-display text-[52px] font-black tabular-nums tracking-[-.03em] text-lavanda">03:17</p>
        <p className="relative mt-1 text-[13px] uppercase tracking-[.2em] text-white/60">mais uma madrugada acordada</p>
        <p className="relative mt-6 font-display text-[24px] font-black leading-[1.18]">“Não durmo direito há meses. Estou no limite.”</p>
      </div>
      <p className="mt-6 text-center font-display text-[19px] font-extrabold leading-snug text-noturno">Se você se identificou com essa frase, você está no lugar certo.</p>
      <p className="texto mt-3 text-center">
        Noites sem dormir não precisam ser “normais de mãe”. Milhares de mães já viveram exatamente isso e descobriram que não era falta de amor, de paciência ou de esforço: era falta de um <b className="text-noturno">plano na ordem certa</b>.
      </p>
      <Botao onClick={seguir} className="mt-7">
        Continuar
      </Botao>
    </div>
  );
}

function TelaImagine({ seguir }: { seguir: () => void }) {
  const linha = [
    { h: '20:30', t: 'Ele dorme no próprio berço', I: Moon },
    { h: '20:45', t: 'Você toma um banho sem pressa', I: Bath },
    { h: '21:15', t: 'Jantar com calma, sem interrupção', I: UtensilsCrossed },
    { h: '22:00', t: 'Um episódio da sua série', I: Tv },
    { h: '23:00', t: 'Você dorme na sua cama. A noite toda.', I: BedDouble },
  ];
  return (
    <div className="wrap pb-10 pt-5">
      {imagens.descanso && (
        <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-[24px] shadow-suave">
          <Image src={imagens.descanso} alt="" fill sizes="520px" className="object-cover" />
        </div>
      )}
      <h2 className="titulo text-center">Quando foi a última vez que você dormiu sem olhar o relógio?</h2>
      <p className="texto mt-3 text-center">Agora imagine uma noite assim:</p>
      <div className="relative mt-5 space-y-2.5 before:absolute before:bottom-4 before:left-[27px] before:top-4 before:w-[2px] before:bg-lavanda">
        {linha.map((l, k) => (
          <div key={l.h} className="relative flex items-center gap-3 rounded-2xl bg-white px-3 py-3 shadow-cartao animate-entra" style={{ animationDelay: `${k * 0.12}s` }}>
            <span className="relative z-10 grid h-9 w-9 shrink-0 place-items-center rounded-full bg-lavanda-bg text-lavanda-forte ring-4 ring-white"><l.I size={17} strokeWidth={1.8} /></span>
            <span className="font-display text-[14px] font-black tabular-nums text-lavanda-forte">{l.h}</span>
            <span className="text-[15px] font-semibold leading-snug text-noturno">{l.t}</span>
          </div>
        ))}
      </div>
      <div className="mt-6 rounded-2xl bg-lavanda-bg px-5 py-4 text-center">
        <p className="text-[15px] leading-relaxed text-noturno/85">
          Ter momentos de descanso <b className="text-noturno">não significa amar menos o seu filho</b>. Você também merece ter noites de sossego.
        </p>
      </div>
      <Botao onClick={seguir} className="mt-7">
        Quero minhas noites de volta
      </Botao>
    </div>
  );
}

function TelaCiclo({ resp, seguir }: { resp: Respostas; seguir: () => void }) {
  const p = PERFIS[perfilDe(resp)];
  const perfil = perfilDe(resp);
  const inicio = { colo: 'Adormece no seu colo', mama: 'Adormece mamando', presenca: 'Adormece com você ao lado', fragmentado: 'Adormece com a sua ajuda' }[perfil];
  const procura = { colo: 'Procura o colo de novo', mama: 'Procura o peito de novo', presenca: 'Procura você de novo', fragmentado: 'Chama você de novo' }[perfil];
  const etapas = [inicio, 'Você o coloca no berço', 'Ele desperta na madrugada', procura, 'Você repete tudo'];
  return (
    <div className="wrap pb-10 pt-5">
      <p className="rotulo text-center text-alerta">O que está por trás das suas noites</p>
      <h2 className="titulo mt-2 text-center">O problema não é o seu filho. É a forma como ele aprendeu a adormecer</h2>
      <div className="relative mx-auto mt-6 aspect-square w-full max-w-[330px]">
        <div className="absolute inset-[13%] rounded-full border-[3px] border-dashed border-alerta/40 animate-gira" />
        <div className="absolute inset-[30%] grid place-items-center rounded-full bg-alerta-claro text-center">
          <span className="px-2 font-display text-[13px] font-black uppercase leading-tight tracking-[.04em] text-alerta-escuro">
            Ciclo de
            <br />
            Dependência
            <br />
            do Sono
          </span>
        </div>
        {etapas.map((t, k) => {
          const a = (k / etapas.length) * Math.PI * 2 - Math.PI / 2;
          return (
            <div key={t} className="absolute w-[36%] -translate-x-1/2 -translate-y-1/2 rounded-xl bg-white px-2 py-1.5 text-center text-[11.5px] font-bold leading-tight text-noturno shadow-cartao" style={{ left: `${50 + 41 * Math.cos(a)}%`, top: `${50 + 41 * Math.sin(a)}%` }}>
              <span className="mr-0.5 text-alerta">{k + 1}.</span> {t}
            </div>
          );
        })}
      </div>
      <p className="texto mt-6">
        Quando um bebê se acostuma a dormir sempre com <b className="text-noturno">{p.muleta}</b>, essa condição vira parte do adormecer. Ao despertar na madrugada (o que todo bebê faz entre um ciclo de sono e outro), ele procura <b className="text-noturno">a mesma ajuda</b> para voltar a dormir.
      </p>
      <p className="texto mt-3">
        É por isso que mudar o horário, colocar música ou testar uma técnica isolada não resolve: o ciclo continua se repetindo, noite após noite. Nós chamamos esse padrão de <b className="text-noturno">Ciclo de Dependência do Sono</b>.
      </p>
      <Botao onClick={seguir} className="mt-7">
        Quero entender como mudar isso
      </Botao>
    </div>
  );
}

function TelaTransicoes({ seguir }: { seguir: () => void }) {
  const t = [
    { n: '1', nome: 'Preparar', noites: 'Noites 1 a 3', d: 'Rotina, ambiente e um ritual previsível: as condições para o novo sono.', cor: 'bg-lavanda-bg text-lavanda-forte' },
    { n: '2', nome: 'Transferir', noites: 'Noites 4 e 5', d: 'Novas formas de conforto e a transição gradual para o berço, com você por perto.', cor: 'bg-salvia-bg text-sereno' },
    { n: '3', nome: 'Consolidar', noites: 'Noites 6 e 7', d: 'Despertares organizados e novos hábitos que se mantêm.', cor: 'bg-ambar-claro text-[#B07A1E]' },
  ];
  return (
    <div className="wrap pb-10 pt-5">
      {imagens.berco && (
        <div className="relative mb-5 aspect-[16/10] overflow-hidden rounded-[24px] shadow-suave">
          <Image src={imagens.berco} alt="" fill sizes="520px" className="object-cover" />
        </div>
      )}
      <p className="rotulo text-center text-sereno">A boa notícia</p>
      <h2 className="titulo mt-2 text-center">Dá para quebrar esse ciclo em 7 noites, sem choro sozinho</h2>
      <p className="texto mt-3 text-center">
        O <b className="text-noturno">Método das 3 Transições do Sono</b> divide a mudança em pequenas etapas, na ordem certa:
      </p>
      <div className="mt-5 space-y-3">
        {t.map((x, k) => (
          <div key={x.n} className="cartao flex gap-3.5 p-4 animate-entra" style={{ animationDelay: `${k * 0.12}s` }}>
            <span className={`grid h-12 w-12 shrink-0 place-items-center rounded-2xl font-display text-[22px] font-black ${x.cor}`}>{x.n}</span>
            <div>
              <p className="font-display text-[18px] font-extrabold text-noturno">
                {x.nome} <span className="ml-1 text-[12.5px] font-bold text-noturno/45">{x.noites}</span>
              </p>
              <p className="mt-0.5 text-[14.5px] leading-snug text-noturno/75">{x.d}</p>
            </div>
          </div>
        ))}
      </div>
      <p className="mt-5 flex items-start gap-2 rounded-2xl bg-salvia-bg px-4 py-3 text-[14.5px] leading-snug text-noturno/85">
        <Heart size={18} className="mt-0.5 shrink-0 text-sereno" fill="currentColor" />
        <span>
          Tudo em <b className="text-noturno">7 noites</b>, sem deixar seu bebê chorando sozinho e sem precisar parar de amamentar.
        </span>
      </p>
      <Botao onClick={seguir} className="mt-7">
        Quero descobrir meu plano
      </Botao>
    </div>
  );
}

/* ============================== ANÁLISE (rápida) ============================== */

function Analise({ fim }: { fim: () => void }) {
  const etapas = ['Fase e idade do seu filho', 'Forma de adormecer', 'Padrão de despertares', 'Impacto na sua rotina', 'Montando seu plano de 7 noites'];
  const [n, setN] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((x) => x + 1), 620);
    const f = setTimeout(fim, 620 * (etapas.length + 1));
    return () => {
      clearInterval(t);
      clearTimeout(f);
    };
  }, [fim, etapas.length]);
  return (
    <div className="wrap flex min-h-dvh flex-col justify-center pb-10 pt-8">
      <LuaBebe className="mx-auto h-20 w-20 animate-flutua" />
      <p className="mt-4 text-center font-display text-[22px] font-black text-noturno">Analisando o sono do seu filho…</p>
      <div className="mt-6 space-y-2.5">
        {etapas.map((e, k) => {
          const ok = n > k;
          const ativo = n === k;
          return (
            <div key={e} className={`flex items-center gap-3 rounded-2xl bg-white px-4 py-3 shadow-cartao transition ${ok || ativo ? 'opacity-100' : 'opacity-40'}`}>
              <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${ok ? 'bg-sereno text-white' : 'border-2 border-noturno/20'}`}>
                {ok ? <Check size={14} strokeWidth={3.5} /> : ativo ? <span className="h-3 w-3 animate-ping rounded-full bg-lavanda-forte" /> : null}
              </span>
              <span className="text-[15px] font-semibold text-noturno">{e}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-6 flex items-center gap-3 rounded-2xl bg-lavanda-bg p-3.5">
        <Avatar tamanho={46} />
        <p className="text-[13px] leading-snug text-noturno/80">
          Plano criado por <b className="text-noturno">{especialista.nome}</b>, já aplicado por mais de {prova.maes} mães.
        </p>
      </div>
    </div>
  );
}
