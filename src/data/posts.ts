export type Post = {
  slug: string;
  title: string;
  tag: string;
  description: string;
  date: string;
  intro: string;
  sections: { h: string; p: string[] }[];
  cta: { label: string; href: string };
};

export const posts: Post[] = [
  {
    slug: 'tendencias-calcados-2026',
    title: 'Como escolher calçados versáteis para sua rotina',
    tag: 'Dicas',
    description: 'Dicas da Casa Dantas para escolher calçados versáteis, confortáveis e fáceis de combinar no dia a dia.',
    date: '2026-01-10',
    intro: 'Um bom calçado acompanha seu ritmo, combina com diferentes ocasiões e entrega conforto do início ao fim do dia.',
    sections: [
      { h: '1. Priorize conforto e ajuste', p: ['Observe numeração, material, solado e sustentação. Para uso diário, conforto é tão importante quanto beleza.'] },
      { h: '2. Escolha cores estratégicas', p: ['Preto, nude, marrom, branco e azul são fáceis de combinar e ajudam a multiplicar looks.'] },
      { h: '3. Conte com atendimento especializado', p: ['A equipe da Casa Dantas ajuda você a encontrar o modelo ideal para cada ocasião.'] },
    ],
    cta: { label: 'Ver o catálogo', href: '/catalogo' },
  },
  {
    slug: 'onde-comprar-calcados-em-quixada',
    title: 'Onde comprar calçados em Quixadá: o que olhar antes de escolher a loja',
    tag: 'Quixadá',
    description: 'Guia para quem procura loja de calçados em Quixadá-CE: variedade, atendimento, troca de numeração e tradição.',
    date: '2026-12-03',
    intro: 'Escolher onde comprar calçado em Quixadá vai além do preço. Variedade, atendimento e a chance de provar o par fazem diferença no conforto e na durabilidade.',
    sections: [
      { h: 'Experimente antes de levar', p: ['Calçado serve de um jeito diferente em cada marca e modelo. Provar o par, andar pela loja e conferir o ajuste evita troca e desconforto depois.'] },
      { h: 'Procure variedade no mesmo lugar', p: ['Uma loja com sandálias, rasteiras, tamancos, scarpins, tênis e linha infantil permite resolver a compra da família toda em uma única visita.'] },
      { h: 'Valorize a tradição e o atendimento', p: ['A Casa Dantas atende Quixadá desde maio de 1973, na Rua Francisco Enéas de Lima, 1891, no Centro. São décadas ajudando famílias a encontrar o calçado certo.'] },
      { h: 'Consulte o catálogo antes de ir', p: ['No catálogo online você vê os modelos disponíveis e confirma a numeração com a equipe pelo WhatsApp antes de visitar a loja.'] },
    ],
    cta: { label: 'Falar no WhatsApp', href: 'https://wa.me/5588997085002' },
  },
  {
    slug: 'como-escolher-o-tamanho-certo-de-calcado',
    title: 'Como escolher o tamanho certo de calçado',
    tag: 'Dicas',
    description: 'Passo a passo simples para acertar a numeração do calçado e evitar bolhas, apertos e trocas.',
    date: '2026-12-03',
    intro: 'Acertar a numeração é o primeiro passo para um calçado confortável. Estas dicas ajudam tanto na loja quanto em compras por catálogo.',
    sections: [
      { h: 'Meça no fim do dia', p: ['Os pés incham ao longo do dia. Provar ou medir no fim da tarde dá uma numeração mais realista.'] },
      { h: 'Meça os dois pés', p: ['É comum um pé ser um pouco maior que o outro. Escolha o tamanho pelo maior.'] },
      { h: 'Lembre que cada modelo é diferente', p: ['Sandálias de tira, scarpins e tênis ajustam de formas distintas. Se estiver em dúvida entre dois números, peça orientação à equipe.'] },
      { h: 'Teste o conforto', p: ['Os dedos devem ter espaço leve, o calcanhar não pode sair e nada deve apertar. Ande alguns passos antes de decidir.'] },
    ],
    cta: { label: 'Tirar dúvida de numeração', href: 'https://wa.me/5588997085002' },
  },
  {
    slug: 'rasteiras-sandalias-e-tamancos-para-o-calor',
    title: 'Rasteiras, sandálias e tamancos: o que usar no calor do Sertão',
    tag: 'Moda',
    description: 'Como escolher rasteiras, sandálias e tamancos leves e confortáveis para o clima quente do Ceará.',
    date: '2026-12-03',
    intro: 'No clima quente do Ceará, calçados leves e abertos ajudam a manter o conforto sem abrir mão do estilo.',
    sections: [
      { h: 'Rasteiras para o dia a dia', p: ['Leves e fáceis de combinar, são ótimas para trabalho, passeio e compras. Prefira palmilha macia e acabamento sem costuras que machuquem.'] },
      { h: 'Tamancos para dar altura com conforto', p: ['Os tamancos entregam altura com base estável, boa opção para quem quer um visual mais produzido sem o aperto de um salto fino.'] },
      { h: 'Papetes e flatforms', p: ['Combinam praticidade com um toque de moda. Vão bem com vestidos, shorts e jeans.'] },
      { h: 'Cuidados para durar mais', p: ['Evite deixar o calçado ao sol forte por muito tempo, limpe com pano úmido e alterne os pares ao longo da semana.'] },
    ],
    cta: { label: 'Ver rasteiras', href: '/categoria/rasteiras' },
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
