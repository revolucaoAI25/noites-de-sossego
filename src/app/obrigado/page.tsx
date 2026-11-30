import { Legal } from '@/components/Legal';
import { marca } from '@/config/oferta';

export const metadata = { title: 'Compra confirmada · Noites de Sossego', robots: { index: false } };

export default function Obrigado() {
  return (
    <Legal titulo="Que bom ter você aqui!">
      <p>Seu pagamento foi confirmado. Em alguns minutos chega no seu e-mail a mensagem <b>“Seu Protocolo Berço em 7 Noites chegou”</b>, com o protocolo, os 3 bônus e o link da sua área de downloads.</p>
      <p><b>Não chegou?</b> Confira a caixa de spam e a aba Promoções (e marque como “não é spam”). Se precisar, fale com a gente: {marca.suporte}.</p>
      <p><b>Por onde começar:</b> leia a introdução e a <b>Noite 1</b> do protocolo (10 minutos) e aplique ainda hoje, na hora de dormir.</p>
    </Legal>
  );
}
