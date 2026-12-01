import Image from 'next/image';

/** Logo: símbolo (lua com bebê) + nome em Nunito, nas cores da marca. */
export function Logo({ tamanho = 34, claro = false }: { tamanho?: number; claro?: boolean }) {
  return (
    <span className="inline-flex items-center gap-2">
      <Image src="/img/logo-simbolo.png" alt="" width={tamanho} height={tamanho} priority className="h-auto" style={{ width: tamanho }} />
      <span className="font-display font-black leading-[.92] tracking-[-.02em]" style={{ fontSize: tamanho * 0.46 }}>
        <span className={claro ? 'text-white' : 'text-noturno'}>Noites de</span>
        <br />
        <span className={claro ? 'text-lavanda' : 'text-lavanda-forte'}>Sossego</span>
      </span>
    </span>
  );
}

/** Estrelinha de quatro pontas da identidade. */
export function Estrela({ className = '', cor = 'currentColor' }: { className?: string; cor?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden>
      <path d="M12 0c.6 6.2 5.8 11.4 12 12-6.2.6-11.4 5.8-12 12-.6-6.2-5.8-11.4-12-12C6.2 11.4 11.4 6.2 12 0Z" fill={cor} />
    </svg>
  );
}

/** Céu noturno decorativo (lua, estrelas e nuvens) para fundos e telas emocionais. */
export function CeuNoturno({ className = '' }: { className?: string }) {
  return (
    <div className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`} aria-hidden>
      <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-lavanda/25 blur-2xl" />
      <div className="absolute -left-10 bottom-0 h-40 w-40 rounded-full bg-salvia/20 blur-2xl" />
      <Estrela className="absolute left-[12%] top-[18%] h-3 w-3 animate-cintila" cor="#E4E3F3" />
      <Estrela className="absolute right-[22%] top-[12%] h-4 w-4 animate-cintila [animation-delay:.8s]" cor="#E4E3F3" />
      <Estrela className="absolute right-[10%] top-[44%] h-2.5 w-2.5 animate-cintila [animation-delay:1.4s]" cor="#E4E3F3" />
      <Estrela className="absolute left-[30%] top-[8%] h-2 w-2 animate-cintila [animation-delay:2s]" cor="#E4E3F3" />
    </div>
  );
}

/** Símbolo da marca (lua crescente com bebê), a partir do arquivo oficial da logo. */
export function LuaBebe({ className = '' }: { className?: string }) {
  return <Image src="/img/logo-simbolo.png" alt="" width={160} height={160} className={`object-contain ${className}`} aria-hidden />;
}

/** Ícones de linha dos perfis de sono. */
export function IconePerfil({ perfil, className = '' }: { perfil: 'colo' | 'mama' | 'presenca' | 'fragmentado'; className?: string }) {
  const s = { stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const, fill: 'none' };
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden>
      {perfil === 'colo' && (
        <g {...s}>
          <circle cx="18" cy="12" r="5" />
          <path d="M10 44V30c0-6 4-10 9-10 3 0 5 1 7 3l6 6" />
          <path d="M22 30c4 3 10 4 16 1" />
          <circle cx="34" cy="24" r="4" />
          <path d="M30 31c3 1 6 1 8 0" />
        </g>
      )}
      {perfil === 'mama' && (
        <g {...s}>
          <path d="M19 6h10v6l3 5v22a4 4 0 0 1-4 4h-8a4 4 0 0 1-4-4V17l3-5Z" />
          <path d="M16 24h16M16 31h16" />
          <path d="M22 6V3h4v3" />
        </g>
      )}
      {perfil === 'presenca' && (
        <g {...s}>
          <path d="M6 30h36M6 30v10M42 30v10M6 22h12a4 4 0 0 1 4 4v4" />
          <circle cx="12" cy="17" r="4" />
          <circle cx="32" cy="22" r="3.5" />
          <path d="M26 30v-2a6 6 0 0 1 12 0v2" />
        </g>
      )}
      {perfil === 'fragmentado' && (
        <g {...s}>
          <path d="M30 6a16 16 0 1 0 12 26A13 13 0 0 1 30 6Z" />
          <path d="M8 40h6l3-6 4 10 4-14 3 10h12" />
        </g>
      )}
    </svg>
  );
}
