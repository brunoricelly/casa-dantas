const img = (u: string, w = 640) => `/api/image?src=${encodeURIComponent(u)}&w=${w}&q=75`;
const base = 'https://files.chatwoot.space/catalogo/';
export const heroShoes = [
  { sku: '497969', name: 'Sandália Dakota', file: '9dcc06ad-c368-4cf0-aac1-f2a1c7dfdef3.jpeg' },
  { sku: '500359', name: 'Sandália Beira Rio', file: '8c692ff3-b1ba-4940-bb9f-7081b762257a.jpeg' },
  { sku: '500713', name: 'Sandália Moleca', file: 'a341c6f1-9ddf-4967-8e00-59da4eecd463.jpeg' },
  { sku: '497119', name: 'Sandália Mississipi', file: '56d5d568-e153-4f48-8d2f-bfd37579a113.jpeg' },
  { sku: '499105', name: 'Sandália Mississipi', file: 'b2bc2dcd-2cd5-4af9-b2f7-333c7ea44859.jpeg' },
  { sku: '497013', name: 'Sandália Beira Rio', file: '74c313cb-fc70-4c8c-997a-38c438226c93.jpeg' },
].map((s) => ({ ...s, src: img(base + s.file, 640), srcLg: img(base + s.file, 960), href: `/catalogo?q=${s.sku}` }));
