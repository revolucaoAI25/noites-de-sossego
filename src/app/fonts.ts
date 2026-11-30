import localFont from 'next/font/local';

// Fontes da identidade, servidas pelo próprio site (carregam rápido e não dependem do Google).
export const nunito = localFont({ src: './fonts/nunito.woff2', weight: '200 1000', display: 'swap', variable: '--font-nunito' });
export const inter = localFont({ src: './fonts/inter.woff2', weight: '100 900', display: 'swap', variable: '--font-inter' });
