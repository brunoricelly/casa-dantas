import { useEffect, useMemo, useState } from 'react';
import { Check, MessageCircle, Search, ShoppingBag, X } from 'lucide-react';
import { categories } from '@/data/categories';
import ProductImageCarousel from './ProductImageCarousel';

const WHATSAPP_NUMBER = '5588997085002';
const PAGE_SIZE = 24;

export type Product = {
  id: string;
  link?: string;
  name: string;
  category: string;
  image: string;
  images?: string[];
  brand: string;
  sku: string;
  specs: string;
};

type CatalogResponse = {
  products: Product[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasMore: boolean;
};

type Props = {
  products?: Product[];
  initialCategory?: string;
};

function buildCatalogUrl({ page, query, category }: { page: number; query: string; category: string }) {
  return `/api/catalogo?${new URLSearchParams({ page: String(page), limit: String(PAGE_SIZE), q: query.trim(), category })}`;
}

function waProductUrl(p: Product) {
  const text = [
    'Olá, Casa Dantas! Tenho interesse neste modelo que vi no site:',
    `Ref: ${p.sku} — ${p.name}`,
    p.brand ? `Marca: ${p.brand}` : '',
    'Tem na minha numeração?',
  ].filter(Boolean).join('\n');
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export default function ProductCatalog({ products: initialProducts = [], initialCategory = 'todos' }: Props) {
  const apiMode = initialProducts.length === 0;
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(initialCategory);
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [page, setPage] = useState(apiMode ? 0 : 1);
  const [total, setTotal] = useState(initialProducts.length);
  const [hasMore, setHasMore] = useState(apiMode);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [error, setError] = useState('');
  const [cart, setCart] = useState<Product[]>([]);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [siteOrigin, setSiteOrigin] = useState('');

  useEffect(() => { setSiteOrigin(window.location.origin); }, []);

  const visibleProducts = useMemo(() => {
    if (apiMode) return products;
    const q = query.trim().toLowerCase();
    return products.filter((p) => {
      const mq = !q || p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.sku.toLowerCase().includes(q) || p.specs.toLowerCase().includes(q);
      const mc = category === 'todos' || p.category === category;
      return mq && mc;
    });
  }, [apiMode, category, products, query]);

  const loadProducts = async ({ nextPage, append, signal }: { nextPage: number; append: boolean; signal?: AbortSignal }) => {
    append ? setLoadingMore(true) : setLoading(true);
    setError('');
    try {
      const res = await fetch(buildCatalogUrl({ page: nextPage, query, category }), { signal, headers: { Accept: 'application/json' } });
      if (!res.ok) throw new Error('Erro ao carregar');
      const data = (await res.json()) as CatalogResponse;
      setProducts((cur) => (append ? [...cur, ...data.products] : data.products));
      setPage(data.page);
      setTotal(data.total);
      setHasMore(data.hasMore);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      setError('Não foi possível carregar os produtos agora. Tente novamente.');
    } finally {
      append ? setLoadingMore(false) : setLoading(false);
    }
  };

  useEffect(() => {
    if (!apiMode) return;
    const c = new AbortController();
    const t = window.setTimeout(() => loadProducts({ nextPage: 1, append: false, signal: c.signal }), 250);
    return () => { window.clearTimeout(t); c.abort(); };
  }, [query, category]);

  const inCart = (id: string) => cart.some((i) => i.id === id);
  const toggleCart = (p: Product) => setCart((items) => (items.some((i) => i.id === p.id) ? items.filter((i) => i.id !== p.id) : [...items, p]));

  useEffect(() => {
    if (!selectedProduct) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setSelectedProduct(null);
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => { document.body.style.overflow = ''; window.removeEventListener('keydown', onKey); };
  }, [selectedProduct]);

  const whatsAppListUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
    ['Olá, Casa Dantas! Separei estes modelos no site:', '', ...cart.map((i, n) => `${n + 1}. Ref: ${i.sku} — ${i.name}`), '', 'Quais têm na minha numeração?'].join('\n')
  )}`;

  const selectedCatalogLink = selectedProduct?.link && siteOrigin ? new URL(selectedProduct.link, siteOrigin).toString() : '';

  return (
    <>
      <div className="space-y-6">
        <div className="flex flex-col gap-4 rounded-2xl border border-dantas-indigo/12 bg-white p-4 shadow-soft lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-1 items-center gap-2.5 rounded-full border border-dantas-indigo/20 bg-dantas-paper px-4 py-2.5">
            <Search size={18} className="shrink-0 text-dantas-indigo/60" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar modelo, marca ou referência..."
              aria-label="Buscar no catálogo"
              className="w-full bg-transparent text-sm text-dantas-ink outline-none placeholder:text-dantas-ink/45"
            />
          </div>

          <div className="relative">
            <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 pr-8 lg:flex-wrap lg:overflow-visible lg:pb-0 lg:pr-0">
              <button
                type="button"
                onClick={() => setCategory('todos')}
                className={`min-h-10 shrink-0 rounded-full px-4 text-xs font-bold uppercase tracking-wider transition active:scale-95 ${category === 'todos' ? 'bg-dantas-indigo text-white' : 'bg-dantas-paper text-dantas-ink/75 hover:text-dantas-indigo'}`}
              >
                Todos
              </button>
              {categories.map((cat) => (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => setCategory(cat.slug)}
                  className={`min-h-10 shrink-0 rounded-full px-4 text-xs font-bold uppercase tracking-wider transition active:scale-95 ${category === cat.slug ? 'bg-dantas-indigo text-white' : 'bg-dantas-paper text-dantas-ink/75 hover:text-dantas-indigo'}`}
                >
                  {cat.name}
                </button>
              ))}
            </div>
            <div className="pointer-events-none absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-white to-transparent lg:hidden" aria-hidden="true" />
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-dantas-ink/70">
          <p className="font-semibold">{loading ? 'Carregando vitrine...' : `${total} modelo(s) encontrados`}</p>
          {cart.length > 0 && (
            <a href={whatsAppListUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-[#15803d] px-4 py-2 text-xs font-bold text-white">
              <ShoppingBag size={15} /> Enviar lista ({cart.length}) no WhatsApp
            </a>
          )}
        </div>

        {error && <div className="rounded-2xl border border-dantas-coral/30 bg-dantas-coral/5 p-4 text-sm font-semibold text-dantas-coral">{error}</div>}

        {loading && products.length === 0 ? (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, i) => <div key={i} className="h-72 animate-pulse rounded-2xl bg-dantas-indigo/5 sm:h-96" />)}
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {visibleProducts.map((product) => {
              const saved = inCart(product.id);
              return (
                <article key={product.id} className="group flex min-w-0 flex-col rounded-2xl border border-dantas-indigo/10 bg-white p-2.5 shadow-soft transition-transform duration-200 sm:p-4 sm:hover:-translate-y-0.5">
                  <ProductImageCarousel images={product.images} fallbackImage={product.image} alt={product.name} clickable onOpen={() => setSelectedProduct(product)} />
                  <div className="flex flex-1 flex-col pt-3 sm:pt-4">
                    <div className="flex flex-wrap items-center justify-between gap-1 text-[10px] font-bold uppercase tracking-[0.14em] text-dantas-terracota sm:text-xs sm:tracking-[0.18em]">
                      <span>Ref. {product.sku}</span>
                      {product.brand && <span className="truncate text-dantas-indigo">{product.brand}</span>}
                    </div>
                    <h3 className="mt-1.5 line-clamp-2 text-base leading-snug text-dantas-navy sm:mt-2 sm:text-2xl">
                      <button type="button" onClick={() => setSelectedProduct(product)} className="text-left hover:text-dantas-coral">{product.name}</button>
                    </h3>
                    <p className="mt-1.5 hidden line-clamp-2 text-sm leading-6 text-dantas-ink/70 sm:block">{product.specs}</p>
                    <div className="mt-auto flex items-center gap-1.5 pt-3 sm:gap-2 sm:pt-5">
                      <a href={waProductUrl(product)} target="_blank" rel="noreferrer" className="btn-primary flex-1 !min-h-11 !px-2.5 !py-2 !text-[11px] sm:!px-4 sm:!py-2.5 sm:!text-xs">
                        <MessageCircle size={14} className="shrink-0" /> <span className="truncate">WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={() => toggleCart(product)}
                        aria-label={saved ? `Remover ${product.name} da lista` : `Salvar ${product.name} na lista`}
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-full border transition active:scale-95 ${saved ? 'border-dantas-indigo bg-dantas-indigo text-white' : 'border-dantas-indigo/25 text-dantas-indigo hover:border-dantas-indigo'}`}
                      >
                        {saved ? <Check size={17} /> : <ShoppingBag size={17} />}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
            {!loading && visibleProducts.length === 0 && <p className="col-span-full py-10 text-dantas-ink/65">Nenhum modelo encontrado com esses filtros.</p>}
          </div>
        )}

        {hasMore && products.length > 0 && (
          <div className="pt-4 text-center">
            <button type="button" onClick={() => loadProducts({ nextPage: page + 1, append: true })} disabled={loadingMore} className="btn-secondary">
              {loadingMore ? 'Carregando...' : 'Ver mais modelos'}
            </button>
          </div>
        )}
      </div>

      {cart.length > 0 && (
        <div className="fixed bottom-20 left-4 right-4 z-40 flex items-center justify-between gap-3 rounded-full bg-dantas-navy px-4 py-2.5 text-white shadow-soft sm:bottom-4 sm:left-4 sm:right-auto sm:justify-start">
          <span className="text-xs font-bold">{cart.length} na lista</span>
          <a href={whatsAppListUrl} target="_blank" rel="noreferrer" className="rounded-full bg-[#D61F2A] px-3.5 py-1.5 text-xs font-bold text-white">Enviar no WhatsApp</a>
        </div>
      )}

      {selectedProduct && (
        <div className="fixed inset-0 z-[999] flex items-end justify-center bg-dantas-navy/60 backdrop-blur-xs sm:items-stretch sm:justify-end" role="dialog" aria-modal="true" onClick={() => setSelectedProduct(null)}>
          <div className="relative flex max-h-[92dvh] w-full max-w-xl flex-col overflow-y-auto overscroll-y-contain rounded-t-3xl bg-white p-5 shadow-2xl sm:h-full sm:max-h-none sm:rounded-none sm:p-8" onClick={(e) => e.stopPropagation()}>
            <div className="mx-auto mb-2 h-1.5 w-12 rounded-full bg-dantas-indigo/15 sm:hidden" aria-hidden="true" />
            <button type="button" onClick={() => setSelectedProduct(null)} aria-label="Fechar" className="ml-auto grid h-11 w-11 shrink-0 place-items-center rounded-full border border-dantas-indigo/15 text-dantas-navy hover:bg-dantas-paper">
              <X size={20} />
            </button>
            <div className="mt-4">
              <ProductImageCarousel images={selectedProduct.images} fallbackImage={selectedProduct.image} alt={selectedProduct.name} variant="modal" />
            </div>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.22em] text-dantas-terracota">Ref. {selectedProduct.sku}</p>
            <h2 className="mt-2 text-3xl text-dantas-navy">{selectedProduct.name}</h2>
            <div className="mt-3 flex flex-wrap gap-2 text-xs font-bold">
              {selectedProduct.brand && <span className="rounded-full bg-dantas-paper px-3 py-1.5 text-dantas-indigo">{selectedProduct.brand}</span>}
              {selectedProduct.category && <span className="rounded-full bg-dantas-paper px-3 py-1.5 text-dantas-ink/70">{selectedProduct.category}</span>}
            </div>
            <p className="mt-5 whitespace-pre-line text-base leading-7 text-dantas-ink/75">{selectedProduct.specs}</p>
            {selectedProduct.link && (
              <a href={selectedProduct.link} className="mt-4 inline-block text-sm font-semibold text-dantas-indigo underline">Abrir página do modelo →</a>
            )}
            <div className="mt-auto flex flex-col gap-3 pt-8 sm:flex-row">
              <a href={waProductUrl(selectedProduct)} target="_blank" rel="noreferrer" className="btn-primary flex-1">
                <MessageCircle size={17} /> Consultar no WhatsApp
              </a>
              <button type="button" onClick={() => toggleCart(selectedProduct)} className="btn-secondary">
                {inCart(selectedProduct.id) ? 'Na sua lista' : 'Salvar na lista'}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
