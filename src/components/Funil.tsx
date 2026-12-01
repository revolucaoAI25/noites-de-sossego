'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowLeft, ArrowRight, Bath, BedDouble, Check, ClipboardCheck, Heart, Lock, Moon, Star, Tv, UtensilsCrossed } from 'lucide-react';
import { IDADES, P, PASSOS, perfilDe, PERFIS, type Op, type Passo, type Respostas } from '@/lib/quiz';
import { especialista, imagens, prova } from '@/config/oferta';
import { track, trackCustom } from '@/lib/tracking';
import { CeuNoturno, Estrela, LuaBebe, Logo } from './Marca';
import { Icone } from './Icone';
import { Diagnostico } from './Diagnostico';
import { Oferta, PopupSaida } from './Oferta';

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
  const [saida, setSaida] = useState(false);
  const telaRef = useRef(tela);
  telaRef.current = tela;

  /** Pop-up de saída: uma vez por sessão, só na oferta. */
  const tentarSaida = useCallback(() => {
    if (ler('nds:saida')) return false;
    gravar('nds:saida', '1');
    setSaida(true);
    return true;
  }, []);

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
      // Na oferta, o primeiro "voltar" do celular abre o pop-up em vez de sair.
      if (telaRef.current === 'oferta' && tentarSaida()) {
        history.pushState(history.state, '', '#oferta');
        return;
      }
      setTela(doEndereco());
      scrollTo({ top: 0 });
    };
    // No computador: mouse saindo pelo topo da janela (indo para as abas ou o X).
    const fora = (e: MouseEvent) => {
      if (telaRef.current === 'oferta' && !e.relatedTarget && e.clientY <= 0) tentarSaida();
    };
    addEventListener('popstate', voltar);
    document.addEventListener('mouseout', fora);
    return () => {
      removeEventListener('popstate', voltar);
      document.removeEventListener('mouseout', fora);
    };
  }, [tentarSaida]);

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
      {saida && tela === 'oferta' && <PopupSaida fechar={() => setSaida(false)} />}
    </div>
  );
}

/* ============================== MOLDURA ============================== */

function Topo({ progresso, voltar }: { progresso: number; voltar?: () => void }) {
  return (
    <header className="sticky top-0 z-30 border-b border-noturno/[.04] bg-creme/85 backdrop-blur-xl">
      <div className="wrap flex h-[56px] items-center">
        <div className="w-12">
          {voltar && (
            <button type="button" aria-label="Voltar" onClick={voltar} className="-ml-2 grid h-10 w-10 place-items-center rounded-full text-noturno/70 transition hover:bg-noturno/5 active:scale-90">
              <ArrowLeft size={21} />
            </button>
          )}
        </div>
        <div className="flex flex-1 justify-center">
          <Logo tamanho={30} />
        </div>
        <div className="w-12 text-right font-display text-[12.5px] font-black tabular-nums text-lavanda-forte">{progresso > 8 ? `${progresso}%` : ''}</div>
      </div>
      <div className="h-[4px] bg-noturno/[.06]">
        <div className="relative h-full bg-gradient-to-r from-lavanda-forte via-[#9C9AD6] to-sereno transition-[width] duration-700 ease-out" style={{ width: `${progresso}%` }}>
          <span className="absolute -right-1 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-sereno shadow-[0_0_0_4px_rgba(83,125,112,.18)]" />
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
  return (
    <div className="pb-10">
      <section className="relative overflow-hidden bg-gradient-to-b from-lavanda-bg via-lavanda-bg/60 to-creme pb-6 pt-5">
        <Estrela className="absolute left-[6%] top-5 h-3 w-3 animate-cintila" cor="#B8B9DB" />
        <Estrela className="absolute right-[6%] top-6 h-2.5 w-2.5 animate-cintila [animation-delay:1s]" cor="#B8B9DB" />
        <div className="wrap relative text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-[12px] font-bold text-sereno ring-1 ring-sereno/20">
            <ClipboardCheck size={13} /> Teste gratuito do sono · 2 minutos
          </span>
          <h1 className="mt-3.5 font-display text-[30px] font-black leading-[1.06] tracking-[-.025em] text-noturno sm:text-[35px]">
            Seu bebê dormindo <span className="grifo whitespace-nowrap">a noite inteira</span> no próprio berço em <span className="whitespace-nowrap text-lavanda-forte">7 noites</span>
          </h1>
          <p className="mx-auto mt-3 max-w-[410px] text-[15.5px] leading-snug text-noturno/70">
            Responda o teste e descubra <b className="text-noturno">o que está impedindo o sono dele</b> e o plano exato para vocês. Sem deixá-lo chorando sozinho.
          </p>
          <div className="mx-auto mt-4 flex w-fit items-center gap-2.5 rounded-full bg-white py-1.5 pl-1.5 pr-3.5 shadow-cartao">
            {especialista.foto ? (
              <Image src={especialista.foto} alt="" width={30} height={30} className="h-[30px] w-[30px] rounded-full object-cover" priority />
            ) : null}
            <span className="text-left text-[12px] leading-tight text-noturno/65">
              Método de <b className="text-noturno">{especialista.nome}</b>
              <span className="flex items-center gap-1">
                <Star size={11} className="text-ambar" fill="currentColor" strokeWidth={0} /> {prova.nota} · {prova.maes} mães
              </span>
            </span>
          </div>
        </div>
      </section>

      <section className="wrap">
        <p className="flex items-center justify-center gap-2 font-display text-[17.5px] font-extrabold text-noturno">
          <span className="h-px w-6 bg-noturno/15" /> Qual é a idade do seu filho? <span className="h-px w-6 bg-noturno/15" />
        </p>
        <div className="mt-3.5 grid grid-cols-2 gap-3">
          {IDADES.map((o, k) => {
            const img = imagens.idade[o.v];
            const sel = valor === o.v;
            return (
              <button
                key={o.v}
                type="button"
                onClick={() => escolher(o.v)}
                className={`group relative aspect-[4/3.6] overflow-hidden rounded-[20px] text-left shadow-suave ring-2 transition duration-200 animate-entra active:scale-[.97] ${sel ? 'ring-sereno' : 'ring-white hover:ring-lavanda'}`}
                style={{ animationDelay: `${k * 70}ms` }}
              >
                {img ? (
                  <Image src={img} alt="" fill sizes="(max-width: 520px) 50vw, 250px" className="object-cover transition duration-700 group-hover:scale-105" priority />
                ) : (
                  <span className="absolute inset-0 bg-gradient-to-br from-lavanda-claro to-lavanda" />
                )}
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-noturno/85 via-noturno/40 to-transparent px-3.5 pb-3 pt-10">
                  <span className="block font-display text-[16.5px] font-black leading-tight text-white">{o.t}</span>
                </span>
                <span className={`absolute right-2.5 top-2.5 grid h-6 w-6 place-items-center rounded-full border-2 transition ${sel ? 'border-sereno bg-sereno text-white animate-pop' : 'border-white/90 bg-white/30 backdrop-blur-sm'}`}>
                  {sel && <Check size={13} strokeWidth={3.5} />}
                </span>
              </button>
            );
          })}
        </div>
        <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-[12.5px] text-noturno/50">
          <Lock size={12} /> Gratuito e anônimo · resultado na hora
        </p>
      </section>
    </div>
  );
}

/** Tons suaves por posição da opção (só no ícone), para dar ritmo visual sem poluir. */
const TONS = ['bg-lavanda-bg text-lavanda-forte', 'bg-salvia-bg text-sereno', 'bg-ambar-claro text-[#B07A1E]', 'bg-[#F6E9EE] text-[#B4677F]'];

function PerguntaTela({ id, resp, responder, seguir }: { id: string; resp: Respostas; responder: (id: string, v: string | string[], avancar?: boolean) => void; seguir: () => void }) {
  const q = P[id];
  const multi = !!q.multi;
  const atual = resp[id];
  const marcados = Array.isArray(atual) ? atual : [];
  const perguntas = PASSOS.filter((x) => x.startsWith('q:'));
  const n = perguntas.indexOf(`q:${id}` as Passo) + 1;
  const total = perguntas.length;
  const animo = n >= total - 1 ? 'última etapa' : n >= total - 3 ? 'quase lá' : n > total / 2 ? 'já passou da metade' : '';
  const alternar = (o: Op) => {
    const novo = marcados.includes(o.v) ? marcados.filter((x) => x !== o.v) : [...marcados, o.v];
    responder(id, novo, false);
  };
  return (
    <div className="wrap pb-28 pt-6">
      <p className="text-center text-[12px] font-bold uppercase tracking-[.14em] text-noturno/45">
        Pergunta {n} de {total}
        {animo && <span className="text-sereno"> · {animo}</span>}
      </p>
      <h2 className="mt-2 text-center font-display text-[25px] font-black leading-[1.15] tracking-[-.015em] text-noturno sm:text-[28px]">{q.titulo}</h2>
      {q.sub && <p className="mt-2 text-center text-[14.5px] text-noturno/55">{q.sub}</p>}
      <div className="mt-6 space-y-2.5">
        {q.ops.map((o, k) => {
          const sel = multi ? marcados.includes(o.v) : atual === o.v;
          return (
            <button
              key={o.v}
              type="button"
              onClick={() => (multi ? alternar(o) : q.cta ? responder(id, o.v, false) : responder(id, o.v))}
              className={`group flex w-full items-center gap-3.5 rounded-[18px] border-[1.5px] bg-white px-3.5 py-3 text-left transition duration-200 animate-entra active:scale-[.985] ${sel ? 'border-sereno shadow-[0_8px_22px_-12px_rgba(83,125,112,.55)] ring-4 ring-sereno/10' : 'border-noturno/[.07] shadow-cartao hover:-translate-y-px hover:border-lavanda'}`}
              style={{ animationDelay: `${k * 55}ms` }}
            >
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-[14px] transition duration-200 ${sel ? 'bg-sereno text-white' : TONS[k % TONS.length]}`}>
                {o.n ? <span className="font-display text-[14px] font-black tabular-nums">{o.n}</span> : <Icone nome={o.i} size={20} />}
              </span>
              <span className="flex-1 text-[16px] font-semibold leading-snug text-noturno">{o.t}</span>
              <span className={`grid h-6 w-6 shrink-0 place-items-center border-2 transition ${multi ? 'rounded-[7px]' : 'rounded-full'} ${sel ? 'border-sereno bg-sereno text-white animate-pop' : 'border-noturno/15'}`}>
                {sel && <Check size={13} strokeWidth={3.5} />}
              </span>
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
    <div className="pb-10">
      <div className="relative overflow-hidden bg-noturno-escuro text-center text-white">
        <div className="relative aspect-[4/4.4] max-h-[480px] w-full">
          {imagens.noite ? <Image src={imagens.noite} alt="" fill sizes="(max-width: 520px) 100vw, 520px" className="object-cover object-[50%_35%] opacity-70" priority /> : <CeuNoturno />}
          <div className="absolute inset-0 bg-gradient-to-t from-noturno-escuro via-noturno-escuro/50 to-noturno-escuro/10" />
          <div className="absolute inset-x-0 bottom-0 px-6 pb-7">
            <p className="font-display text-[54px] font-black tabular-nums leading-none tracking-[-.03em] text-lavanda drop-shadow">03:17</p>
            <p className="mt-1.5 text-[12px] uppercase tracking-[.22em] text-white/65">mais uma madrugada acordada</p>
            <p className="mx-auto mt-4 max-w-[380px] font-display text-[23px] font-black leading-[1.2]">“Não durmo direito há meses. Estou no limite.”</p>
          </div>
        </div>
      </div>
      <div className="wrap pt-6">
        <p className="text-center font-display text-[19px] font-extrabold leading-snug text-noturno">Se você se identificou com essa frase, você está no lugar certo.</p>
        <p className="texto mt-3 text-center">
          Milhares de mães já viveram exatamente isso e descobriram que não era falta de amor, de paciência ou de esforço: era falta de um <b className="text-noturno">plano na ordem certa</b>.
        </p>
        <Botao onClick={seguir} className="mt-7">
          Continuar
        </Botao>
      </div>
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
  const passo = 640;
  const totalMs = passo * (etapas.length + 1);
  const [n, setN] = useState(0);
  const [pct, setPct] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setN((x) => x + 1), passo);
    const f = setTimeout(fim, totalMs);
    const t0 = performance.now();
    let raf = 0;
    const anima = (agora: number) => {
      const p = Math.min(1, (agora - t0) / (totalMs - 250));
      setPct(Math.round(100 * (1 - Math.pow(1 - p, 2))));
      if (p < 1) raf = requestAnimationFrame(anima);
    };
    raf = requestAnimationFrame(anima);
    return () => {
      clearInterval(t);
      clearTimeout(f);
      cancelAnimationFrame(raf);
    };
  }, [fim, totalMs]);
  const r = 54;
  const c = 2 * Math.PI * r;
  return (
    <div className="wrap flex min-h-dvh flex-col justify-center pb-10 pt-8">
      <div className="relative mx-auto h-[150px] w-[150px]">
        <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
          <defs>
            <linearGradient id="anel" x1="0" x2="1">
              <stop offset="0" stopColor="#8E86C8" />
              <stop offset="1" stopColor="#537D70" />
            </linearGradient>
          </defs>
          <circle cx="64" cy="64" r={r} fill="none" stroke="#343B60" strokeOpacity=".07" strokeWidth="9" />
          <circle cx="64" cy="64" r={r} fill="none" stroke="url(#anel)" strokeWidth="9" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - pct / 100)} />
        </svg>
        <div className="absolute inset-0 grid place-items-center">
          <div className="text-center">
            <LuaBebe className="mx-auto h-11 w-11 animate-flutua" />
            <p className="font-display text-[22px] font-black tabular-nums leading-none text-noturno">{pct}%</p>
          </div>
        </div>
      </div>
      <p className="mt-5 text-center font-display text-[22px] font-black text-noturno">Analisando o sono do seu filho…</p>
      <div className="mt-6 space-y-2">
        {etapas.map((e, k) => {
          const ok = n > k;
          const ativo = n === k;
          return (
            <div key={e} className={`flex items-center gap-3 rounded-[16px] border-[1.5px] bg-white px-4 py-3 transition duration-300 ${ok ? 'border-sereno/30' : 'border-noturno/[.06]'} ${ok || ativo ? 'opacity-100' : 'opacity-40'}`}>
              <span className={`grid h-6 w-6 shrink-0 place-items-center rounded-full ${ok ? 'bg-sereno text-white animate-pop' : 'border-2 border-noturno/20'}`}>
                {ok ? <Check size={14} strokeWidth={3.5} /> : ativo ? <span className="h-3 w-3 animate-ping rounded-full bg-lavanda-forte" /> : null}
              </span>
              <span className="text-[15px] font-semibold text-noturno">{e}</span>
            </div>
          );
        })}
      </div>
      <div className="mt-6 flex items-center gap-3 rounded-[16px] bg-lavanda-bg p-3.5">
        <Avatar tamanho={46} />
        <p className="text-[13px] leading-snug text-noturno/80">
          Plano criado por <b className="text-noturno">{especialista.nome}</b>, já aplicado por mais de {prova.maes} mães.
        </p>
      </div>
    </div>
  );
}

