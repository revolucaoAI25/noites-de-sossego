/**
 * Arquivos entregues por e-mail depois da compra.
 * Coloque os PDFs em `public/a-6212b2dea9344925d82659aa/` com estes nomes, ou hospede fora (Drive, Vercel Blob…)
 * e preencha `url` de cada arquivo ou a variável ENTREGA_BASE_URL (pasta com os mesmos nomes).
 */
export const PASTA = 'a-6212b2dea9344925d82659aa';

export type Grupo = 'comece' | 'protocolo' | 'bonus' | 'extra';

export type Arquivo = {
  id: string;
  grupo: Grupo;
  titulo: string;
  desc: string;
  arquivo: string;
  /** Link externo (Drive etc.). Vazio = usa a pasta do site. */
  url?: string;
  /** Arquivo de order bump: só abre para quem comprou aquele bump. */
  bump?: string;
};

export const ARQUIVOS: Arquivo[] = [
  { id: 'protocolo', grupo: 'protocolo', titulo: 'Protocolo Berço em 7 Noites', desc: 'O plano completo: as 7 noites, as trilhas por perfil e as adaptações por idade. Abra no celular.', arquivo: 'Protocolo Berco em 7 Noites.pdf' },
  { id: 'diario', grupo: 'bonus', titulo: 'Bônus 1 · Diário das 7 Noites', desc: 'Para imprimir ou preencher no celular.', arquivo: 'Bonus 1 - Diario das 7 Noites.pdf' },
  { id: 'checklist', grupo: 'bonus', titulo: 'Bônus 2 · Checklist do Quarto Perfeito', desc: 'Revise o quarto em 5 minutos, antes da Noite 2.', arquivo: 'Bonus 2 - Checklist do Quarto Perfeito.pdf' },
  { id: 'mapa', grupo: 'bonus', titulo: 'Bônus 3 · Mapa do Sono por Idade', desc: 'Consulta rápida por fase.', arquivo: 'Bonus 3 - Mapa do Sono por Idade.pdf' },
  { id: 'x-sos', grupo: 'extra', bump: 'sos', titulo: 'SOS Bebê Acordou', desc: 'Manual de consulta rápida (PDF)', arquivo: 'Extra - SOS Bebe Acordou.pdf' },
  { id: 'x-sos-cartoes', grupo: 'extra', bump: 'sos', titulo: 'SOS Bebê Acordou', desc: '20 cartões para o celular (pasta no Google Drive)', arquivo: 'Extra - SOS Bebe Acordou - Cartoes.zip', url: 'https://drive.google.com/drive/folders/1VHS8KeUOoA4tu-ZEAdFSkcOgNV0EN0Ex' },
  { id: 'x-sonecas', grupo: 'extra', bump: 'sonecas', titulo: 'Sonecas Longas', desc: 'Guia, rotinas prontas e planejador (PDF)', arquivo: 'Extra - Sonecas Longas.pdf' },
  { id: 'x-kit', grupo: 'extra', bump: 'kit', titulo: 'Kit Dorme Mais Rápido', desc: 'Guia, histórias e playlists (PDF)', arquivo: 'Extra - Kit Dorme Mais Rapido.pdf' },
  { id: 'x-kit-audios', grupo: 'extra', bump: 'kit', titulo: 'Kit Dorme Mais Rápido', desc: '8 áudios para dormir (pasta no Google Drive)', arquivo: 'Extra - Kit Dorme Mais Rapido - Audios.zip', url: 'https://drive.google.com/drive/folders/1Qcc0WNRXbJ0eQ3VfzMmCmrA-yZ_NF_Kx' },
];

/**
 * Order bumps (nomes exatamente como na Kiwify). A Kiwify registra cada bump como uma compra à parte:
 * o site manda o e-mail com o material e repassa a venda para a Utmify.
 * `chaves`: trechos do nome do produto que identificam o bump (sem acento, minúsculas).
 */
export const BUMPS: { id: string; nome: string; chaves: string[]; inclui?: string[] }[] = [
  { id: 'sos', nome: 'SOS Bebê Acordou: O Que Fazer para Ele Voltar a Dormir', chaves: ['sos bebe acordou'] },
  { id: 'sonecas', nome: 'Sonecas Longas: Guia de Janelas de Sono e Rotinas Prontas', chaves: ['sonecas longas'] },
  { id: 'kit', nome: 'Kit Dorme Mais Rápido: Histórias, Sons e Rituais para a Hora de Dormir', chaves: ['kit dorme mais rapido', 'dorme mais rapido'] },
];
/** Nome do produto principal na Kiwify. */
export const PRODUTO_PRINCIPAL = 'Protocolo Berço em 7 Noites';

const norm = (t: string) => t.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
/** Qual bump é este produto (pelo nome que veio da Kiwify)? */
export const bumpDoProduto = (nome: string) => BUMPS.find((b) => b.chaves.some((k) => norm(nome).includes(norm(k))));
export const bumpsLiberados = (ids: string[] = []) => [...new Set(ids.flatMap((id) => [id, ...(BUMPS.find((b) => b.id === id)?.inclui ?? [])]))];
export const arquivosDoBump = (id: string) => {
  const ids = bumpsLiberados([id]);
  return ARQUIVOS.filter((a) => a.bump && ids.includes(a.bump));
};
/** O link de acesso libera este arquivo? (arquivos de bump só para quem comprou o bump) */
export const podeBaixar = (a: Arquivo, bumps: string[] = []) => !a.bump || bumpsLiberados(bumps).includes(a.bump);

export const GRUPOS: Record<Grupo, { titulo: string; desc: string }> = {
  comece: { titulo: 'Comece por aqui', desc: '' },
  protocolo: { titulo: 'Seu plano', desc: 'Leia a introdução e a Noite 1 ainda hoje (10 minutos).' },
  bonus: { titulo: 'Seus 3 bônus', desc: 'Use junto com o protocolo, a partir da Noite 1.' },
  extra: { titulo: 'Seus materiais extras', desc: 'Os materiais que você acrescentou na compra.' },
};

export function urlArquivo(a: Arquivo, site: string): string {
  if (a.url) return a.url;
  const base = process.env.ENTREGA_BASE_URL?.replace(/\/$/, '') || `${site}/${PASTA}`;
  return `${base}/${encodeURIComponent(a.arquivo)}`;
}
