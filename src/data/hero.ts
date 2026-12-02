const img = (u: string, w = 640, q = 76) =>
  `/api/image?src=${encodeURIComponent(u)}&w=${w}&q=${q}`;
const base = 'https://files.chatwoot.space/catalogo/';

export type HeroSlide = {
  sku: string;
  name: string;
  brand: string;
  category: string;
  categoryLabel: string;
  file: string;
  src: string;
  srcLg: string;
  thumb: string;
  href: string;
};

const rawSlides = [
  {
    sku: '500656',
    name: 'Sandália Beira Rio 8561.105',
    brand: 'Beira Rio',
    category: 'feminino',
    categoryLabel: 'Feminino',
    file: 'ffbfeeae-df94-4b09-b8ac-f55e73ed07f7.jpeg',
  },
  {
    sku: '496738',
    name: 'Rasteira La Femme 13.1130',
    brand: 'La Femme',
    category: 'rasteiras',
    categoryLabel: 'Rasteiras',
    file: 'cca8a328-7e91-45b2-86fc-23e7b2beb78c.jpeg',
  },
  {
    sku: '499334',
    name: 'Tamanco Modare 7172.110',
    brand: 'Modare',
    category: 'tamancos',
    categoryLabel: 'Tamancos',
    file: '56e0a2db-c952-43e1-b4de-7899e1299546.jpeg',
  },
  {
    sku: '497117',
    name: 'Papete Beira Rio 8488.108',
    brand: 'Beira Rio',
    category: 'papetes',
    categoryLabel: 'Papetes',
    file: '377b7d18-bb2b-4b7f-8888-b2e01a8bafd5.jpeg',
  },
  {
    sku: '499023',
    name: 'Scarpin Vizzano 1441.107',
    brand: 'Vizzano',
    category: 'scarpins',
    categoryLabel: 'Scarpins',
    file: '34c1a487-aa67-4481-9b14-a3892d0076fb.jpeg',
  },
  {
    sku: '500024',
    name: 'Tênis Olympikus Pride 4',
    brand: 'Olympikus',
    category: 'esportivo',
    categoryLabel: 'Esportivo',
    file: 'be85d34f-506f-4792-9752-029c0227c2ad.jpeg',
  },
  {
    sku: '500058',
    name: 'Babuch Disney Infantil 23348',
    brand: 'Casa Dantas',
    category: 'infantil',
    categoryLabel: 'Infantil',
    file: '59b7c486-e6e1-4d26-ad08-a2a247f343fc.jpeg',
  },
  {
    sku: '500984',
    name: 'Scarpin Slingback Modare',
    brand: 'Modare',
    category: 'feminino',
    categoryLabel: 'Feminino',
    file: '3b7ba92c-4f48-40ce-a672-1184cf57c9c7.webp',
  },
  {
    sku: '499662',
    name: 'Rasteira La Femme 1046.360',
    brand: 'La Femme',
    category: 'rasteiras',
    categoryLabel: 'Rasteiras',
    file: '41777764-d37f-47c5-a604-a07fecd8b63f.jpeg',
  },
  {
    sku: '499738',
    name: 'Tamanco Moleca 5536.104',
    brand: 'Moleca',
    category: 'tamancos',
    categoryLabel: 'Tamancos',
    file: 'd6fd88da-ea13-4ee0-82a7-88743f74679e.jpeg',
  },
  {
    sku: '499532',
    name: 'Papete Moleca 5469.135',
    brand: 'Moleca',
    category: 'papetes',
    categoryLabel: 'Papetes',
    file: '864c5b36-644b-4817-8ea2-e0390409d157.jpeg',
  },
  {
    sku: '500012',
    name: 'Scarpin Modare 7013.580',
    brand: 'Modare',
    category: 'scarpins',
    categoryLabel: 'Scarpins',
    file: '1db06c3f-2506-4b26-ac5b-548361173919.jpeg',
  },
  {
    sku: '499955',
    name: 'Tênis Olympikus Swift 5',
    brand: 'Olympikus',
    category: 'esportivo',
    categoryLabel: 'Esportivo',
    file: '77c49552-e9e6-4c11-9eaf-9f133c7d00e1.jpeg',
  },
  {
    sku: '403382',
    name: 'Crok Kemo Kids 10/13',
    brand: 'Kemo',
    category: 'infantil',
    categoryLabel: 'Infantil',
    file: '7d64cf8e-652e-4190-a375-a02e69e6dfe0.jpeg',
  },
];

export const heroShoes: HeroSlide[] = rawSlides.map((s) => ({
  ...s,
  src: img(base + s.file, 640, 76),
  srcLg: img(base + s.file, 960, 80),
  thumb: img(base + s.file, 240, 70),
  href: `/catalogo/produto/${s.sku}`,
}));

export const categoryThumbs: Record<string, string> = {
  feminino: heroShoes[0].thumb,
  rasteiras: heroShoes[1].thumb,
  tamancos: heroShoes[2].thumb,
  papetes: heroShoes[3].thumb,
  scarpins: heroShoes[4].thumb,
  esportivo: heroShoes[5].thumb,
  infantil: heroShoes[6].thumb,
};
