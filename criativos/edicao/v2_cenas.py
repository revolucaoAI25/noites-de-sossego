"""Cenas de cada roteiro, ancoradas na fala (trecho do texto onde a cena começa)."""
A = lambda i, ss=0.5: ('A', dict(id=i, ss=ss))
S = lambda i, kb='in', v='a', z=(1.0, 1.08): ('S', dict(id=i, kb=kb, v=v, z=z))

def c(anc, x): return (anc,) + x

CENAS = {
 'N01': dict(musica='piano', cta='Toque em Saiba Mais',
   cenas=[c(0, A('L02', 2.6)), c('e acorda no segundo', A('L03', 1.0)), c('presta atenção', A('L04', 0.8)), c('Você embala', A('L05', 1.2)),
          c('sem conseguir', A('M04', 0.6)), c('Isso acontece', A('L01', 1.2)), c('Quando isso muda', A('M01', 0.6)),
          c('A boa notícia', A('R04', 0.3)), c('sem tirar o colo', A('N05', 0.8)), c('e sem deixar', A('P05c', 0.8)),
          c('O Protocolo', ('PROD', dict(bg='R07')))],
   produto=[('O Protocolo', 'capa', None), ('noite por noite', 'paginas', None), ('com o Método', 'transicoes', None), ('Toque em', 'final', None)],
   chave=['colo', 'berço', 'acorda', 'colo', 'chorando', 'sozinho', 'Protocolo', '7', 'Noites', 'Método', 'Transições', 'Saiba', 'Mais'],
   fx=[('L03', 1.0, 1.4, 'e acorda no segundo', 0.25)]),

 'N02': dict(musica='otimista', cta='Toque em Saiba Mais',
   cenas=[c(0, A('R04', 0.3)), c('sem deixar', A('R05', 0.5)), c('São', A('N05', 0.8)), c('Primeiro você', S('R01', 'in')),
          c('Depois ensina', A('P01', 0.5)), c('E por fim', S('R07', 'out')), c('Está tudo', ('PROD', dict(bg='R07'))),
          c('Porque ninar', A('L05', 1.0)), c('acordar', A('M02', 0.8)), c('e não ter', S('E02', 'in')), c('não precisa', S('M05b', 'out')),
          c('Toque em', ('PROD', dict(bg='R10')))],
   chips=[('Primeiro você', 'Depois ensina', '**1** · Preparar'), ('Depois ensina', 'E por fim', '**2** · Transferir'), ('E por fim', 'Está tudo', '**3** · Consolidar')],
   produto=[('Está tudo', 'capa', None), ('com o que fazer', 'paginas', None), ('Toque em', 'final', None)],
   chave=['método', 'próprio', 'berço', 'chorando', 'sozinho', 'Protocolo', '7', 'Noites', 'normal', 'Saiba', 'Mais']),

 'N03': dict(musica='otimista', cta='Toque em Saiba Mais',
   cenas=[c(0, A('M01', 0.4)), c('assiste', A('M02', 0.8)), c('Esse é o Protocolo', ('PROD', dict(bg='R07'))),
          c('Eu sei como é', A('M04', 0.5)), c('você mal deita', S('E05', 'in')), c('O dia começa', S('M05b', 'out')), c('o café esfria', S('E02', 'in')),
          c('a paciência', A('L05', 1.4)), c('E nenhuma dica', S('M06', 'in')), c('Aqui você faz', A('R04', 0.3)),
          c('Tudo por', ('PROD', dict(bg='R10')))],
   produto=[('Esse é o Protocolo', 'capa', None), ('um plano noite', 'paginas', None), ('E vem com', 'bonus', ['o diário', 'o checklist', 'o mapa']),
            ('Tudo por', 'preco', 'Tudo por')],
   chave=['acorda', 'noite', 'Protocolo', '7', 'Noites', 'bônus', 'cansada', 'paciência', 'R$', '19,90', 'Saiba', 'Mais']),

 'N04': dict(musica='piano', cta='Toque em Saiba Mais',
   cenas=[c(0, A('N01', 0.3)), c('e acorda de hora', S('N02', 'in')), c('isso tem nome', S('N01b', 'in')), c('Chama', S('N04', 'in')),
          c('O bebê aprende', A('N01', 3.0)), c('e precisa', S('N02', 'out', 'b')), c('Por isso', S('N03', 'out')),
          c('E não', A('N05', 0.6)), c('O Protocolo', ('PROD', dict(bg='N04'))), c('Toque em', ('PROD', dict(bg='R10')))],
   produto=[('O Protocolo', 'capa', None), ('como apresentar', 'paginas', None), ('mantendo', 'celular', None), ('Toque em', 'final', None)],
   chave=['mamando', 'peito', 'associação', 'sono', 'desmamar', 'amamentação', 'Protocolo', '7', 'Noites', 'Saiba', 'Mais']),

 'N05': dict(musica='piano', cta='Toque em Saiba Mais',
   cenas=[c(0, S('P04', 'in')), c('Você levanta', S('P02', 'in')), c('segura', S('P03', 'in', 'a', (1.0, 1.12))), c('e ele acorda', S('P04', 'in', 'b')), c('De novo', S('P05', 'out')),
          c('Muitos bebês', A('P01', 0.5)), c('E tirar', S('P05', 'in', 'b')), c('O caminho', S('P06a', 'in')), c('com segurança', S('P06b', 'in')),
          c('até ele', S('P06c', 'in')), c('É exatamente', ('PROD', dict(bg='P06c')))],
   produto=[('É exatamente', 'capa', None), ('noite por noite', 'transicoes', None), ('Toque em', 'final', None)],
   chave=['acorda', 'perto', 'choro', 'aos', 'poucos', 'sozinho', 'berço', 'Protocolo', '7', 'Noites', 'Saiba', 'Mais'],
   fx=[('L03', 1.5, 1.2, 'e ele acorda', 0.22)]),

 'N06': dict(musica='curiosidade', cta='Toque em Saiba Mais',
   cenas=[c(0, ('GRID', dict(ids=['L01', 'N01', 'P01', 'M01']))), c('Um: só', A('L01', 0.8)), c('Dois:', A('N01', 0.5)), c('Três:', A('P01', 0.5)),
          c('Quatro:', A('M01', 0.4)), c('mas acorda', A('M02', 0.8)), c('É por isso', ('GRID', dict(ids=['L01', 'N01', 'P01', 'M01']))),
          c('Faz o teste', ('PHONE', dict(ss=0.0)))],
   grades=[(0.0, 'Um: só'), ('É por isso', 'Faz o teste')],
   chips=[('Um: só', 'Dois:', '**1** · Só no colo'), ('Dois:', 'Três:', '**2** · Só mamando'), ('Três:', 'Quatro:', '**3** · Só com você do lado'),
          ('Quatro:', 'É por isso', '**4** · Acorda várias vezes')],
   phone='Faz o teste',
   chave=['4', 'perfis', 'colo', 'mamando', 'lado', 'madrugada', 'diferente', 'teste', 'gratuito', '2', 'minutos', 'perfil']),

 'N07': dict(musica='piano', cta='Toque em Saiba Mais',
   cenas=[c(0, S('C03_X1', 'in')), c('Foi o tempo', S('C03_X1', 'out', 'b')), c('Madrugadas', S('C03_X1', 'out', 'a', (1.12, 1.22))), c('Ela tentou', S('M06', 'in')), c('e nada', S('C03_X2', 'in')),
          c('Até entender', S('BR03', 'in', 'a', (1.0, 1.05))), c('Era a ordem', S('BR01', 'in', 'a', (1.04, 1.1))),
          c('Ela organizou', ('PROD', dict(bg='BR06'))), c('E a Alice', A('R05', 0.5)), c('Foi assim', ('PROD', dict(bg='BR06')))],
   produto=[('Ela organizou', 'transicoes', {'preparar': 'preparar,', 'transferir': 'transferir', 'consolidar': 'consolidar.'}),
            ('Foi assim', 'capa', None), ('Toque em', 'final', None)],
   chave=['14', 'meses', 'colo', 'internet', 'ordem', 'mudanças', 'preparar,', 'transferir', 'consolidar.', 'berço.', 'Protocolo', 'Bruna.', 'Saiba', 'Mais']),

 'N08': dict(musica='piano', cta='Toque em Saiba Mais',
   cenas=[c(0, S('E05', 'in')), c('Tomou', S('E02', 'in')), c('Um banho', S('E03', 'out')), c('Quando o bebê', A('L05', 1.2)),
          c('ninguém', S('E04', 'in')), c('E não é', A('M04', 0.5)), c('Falta um caminho', S('R07', 'in')),
          c('O Protocolo', ('PROD', dict(bg='R07')))],
   produto=[('O Protocolo', 'capa', None), ('com o Método', 'transicoes', None), ('de sono e', 'bonus', None),
            ('Por apenas', 'preco', 'Por apenas'), ('Toque em', 'preco', 'Por apenas')],
   chave=['noite', 'toda', 'café', 'banho', 'descansa.', 'caminho.', 'Protocolo', '7', 'Noites', 'R$', '19,90', 'celular.', 'Saiba', 'Mais']),
}
