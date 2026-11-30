import { Download, FileText, Moon, Gift, BookOpen, Sparkles } from 'lucide-react';
import { Logo } from '@/components/Marca';
import { ARQUIVOS, GRUPOS, podeBaixar, type Grupo } from '@/config/entrega';
import { marca } from '@/config/oferta';
import { lerToken } from '@/lib/entrega';

export const metadata = { title: 'Meus arquivos · Noites de Sossego', robots: { index: false, follow: false } };
export const dynamic = 'force-dynamic';

const ICONE: Record<Grupo, typeof Moon> = { comece: BookOpen, protocolo: Moon, bonus: Gift, extra: Sparkles };

export default async function Acesso({ searchParams }: { searchParams: Promise<{ t?: string }> }) {
  const { t } = await searchParams;
  const a = lerToken(t);
  const link = (id: string) => `/api/baixar/${id}?t=${encodeURIComponent(t ?? '')}`;

  if (!a) {
    return (
      <main className="wrap min-h-dvh py-10">
        <Logo />
        <h1 className="mt-8 font-display text-[26px] font-extrabold">Link de acesso inválido</h1>
        <p className="mt-3 text-[16px] leading-relaxed text-noturno/75">
          Use o botão do e-mail que você recebeu depois da compra (assunto “Seu Protocolo Berço em 7 Noites chegou”). Não encontrou? Confira o spam e a aba Promoções, ou fale com a gente: <b>{marca.suporte}</b>.
        </p>
      </main>
    );
  }

  const primeiro = (a.n || '').trim().split(/\s+/)[0];
  const grupos: Grupo[] = ['protocolo', 'bonus', 'extra'];

  return (
    <main className="min-h-dvh bg-creme pb-16">
      <div className="bg-noturno pb-10 pt-6 text-creme">
        <div className="wrap">
          <Logo claro />
          <h1 className="mt-8 font-display text-[28px] font-extrabold leading-tight sm:text-[34px]">{primeiro ? `${primeiro}, aqui estão` : 'Aqui estão'} os seus arquivos</h1>
          <p className="mt-2 text-[16px] leading-relaxed text-creme/80">Protocolo Berço em 7 Noites + 3 bônus. Esta página fica sempre disponível pelo link do seu e-mail.</p>
        </div>
      </div>

      <div className="wrap -mt-5 space-y-5">
        <section className="cartao p-5">
          <h2 className="font-display text-[17px] font-extrabold">Por onde começar</h2>
          <ol className="mt-3 space-y-2 text-[15px] leading-relaxed text-noturno/80">
            <li>
              <b className="text-noturno">1.</b> Abra o <b>Protocolo</b> no celular e leia a introdução (5 minutos).
            </li>
            <li>
              <b className="text-noturno">2.</b> Leia a <b>Noite 1</b> e aplique ainda hoje, na hora de dormir.
            </li>
            <li>
              <b className="text-noturno">3.</b> Anote a noite no <b>Diário das 7 Noites</b>: ver a evolução dá força para seguir.
            </li>
          </ol>
        </section>

        {grupos.map((g) => {
          const Icone = ICONE[g];
          const lista = ARQUIVOS.filter((x) => x.grupo === g && podeBaixar(x, a.b));
          if (!lista.length) return null;
          return (
            <section key={g} className="cartao p-5">
              <div className="flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-full bg-salvia-bg text-sereno">
                  <Icone size={18} />
                </span>
                <div>
                  <h2 className="font-display text-[17px] font-extrabold leading-tight">{GRUPOS[g].titulo}</h2>
                  {GRUPOS[g].desc && <p className="text-[13.5px] text-noturno/60">{GRUPOS[g].desc}</p>}
                </div>
              </div>
              <div className="mt-4 space-y-2.5">
                {(g === 'bonus' || g === 'extra')
                  ? [...new Set(lista.map((x) => x.titulo))].map((titulo) => {
                      const fs = lista.filter((x) => x.titulo === titulo);
                      return (
                        <div key={titulo} className="rounded-2xl bg-creme/70 p-3.5">
                          <p className="font-display text-[15px] font-extrabold">{titulo}</p>
                          <div className="mt-2 flex flex-wrap gap-2">
                            {fs.map((x) => (
                              <Botao key={x.id} href={link(x.id)} t={x.desc} />
                            ))}
                          </div>
                        </div>
                      );
                    })
                  : lista.map((x) => (
                      <a key={x.id} href={link(x.id)} className="flex items-center gap-3 rounded-2xl bg-creme/70 p-3.5 transition hover:bg-salvia-bg">
                        <FileText size={20} className="shrink-0 text-lavanda-forte" />
                        <span className="min-w-0 flex-1">
                          <span className="block font-display text-[15px] font-extrabold leading-snug">{x.titulo}</span>
                          <span className="block text-[13.5px] leading-snug text-noturno/60">{x.desc}</span>
                        </span>
                        <Download size={18} className="shrink-0 text-sereno" />
                      </a>
                    ))}
              </div>
            </section>
          );
        })}

        <p className="px-2 text-center text-[13px] leading-relaxed text-noturno/55">
          Precisa de ajuda? Fale com a gente: {marca.suporte}. Os arquivos são para uso pessoal: não compartilhe este link.
        </p>
      </div>
    </main>
  );
}

function Botao({ href, t }: { href: string; t: string }) {
  return (
    <a href={href} className="inline-flex items-center gap-1.5 rounded-full bg-noturno px-4 py-2 text-[14px] font-extrabold text-creme">
      <Download size={15} /> {t}
    </a>
  );
}
