import type { ReactNode } from "react";
import {
  BookOpen,
  Cloud,
  CookingPot,
  Droplets,
  Flame,
  Hand,
  LayoutGrid,
  Leaf,
  Sparkles,
  SprayCan,
  Wheat,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import {
  PAGE_SIZE,
  QUICK,
  SHELVES,
  brands,
  categoryCounts,
  filterCatalog,
  matchesRule,
  products,
  type SortMode,
} from "@/lib/commerce";
import { QtyControl } from "@/components/store/qty-control";

const ICONS: Record<string, LucideIcon> = {
  ALL: LayoutGrid,
  BIYYAM: Wheat,
  BIYYAM_RAVVA: Wheat,
  MILLETS: Leaf,
  MILLETS_RAVVA: Leaf,
  FLOURS_POHA: CookingPot,
  GHEE: Droplets,
  OILS: Droplets,
  DALS: Leaf,
  SPICES_PODIS: Flame,
  SWEET_SALT: Sparkles,
  AGARBATTILU: Flame,
  DHOOP_CONES: Cloud,
  POOJA_OTHER: Sparkles,
  HAND_WASH: Hand,
  CLEANERS: SprayCan,
  SOAPS_CARE: Sparkles,
  SEEDS_AYUR: Leaf,
  BOOKS: BookOpen,
};

export function Catalog({
  query,
  catId,
  brand,
  onCat,
  onBrand,
  onReset,
}: {
  query: string;
  catId: string;
  brand: string;
  onCat: (id: string) => void;
  onBrand: (brand: string) => void;
  onReset: () => void;
}) {
  const [sort, setSort] = useState<SortMode>("AZ");
  const [page, setPage] = useState(1);
  const active = [...QUICK, ...SHELVES].find((c) => c.id === catId) ?? SHELVES[0];

  const matching = useMemo(
    () => products.filter((p) => matchesRule(p.name, active.match, active.id)),
    [active.match, active.id],
  );
  const availableBrands = useMemo(
    () => brands.filter((b) => matching.some((p) => p.brand === b)),
    [matching],
  );
  const filtered = useMemo(
    () => filterCatalog({ catId: active.id, match: active.match, brand, query, sort }),
    [active.id, active.match, brand, query, sort],
  );

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const start = (safePage - 1) * PAGE_SIZE;
  const pageItems = filtered.slice(start, start + PAGE_SIZE);
  const dirty = Boolean(query.trim()) || (catId !== "ALL" && catId !== "N_ALL") || brand !== "ALL";

  useEffect(() => {
    setPage(1);
  }, [query, catId, brand, sort]);

  function pickCat(id: string) {
    onCat(id);
    setPage(1);
  }

  function go(n: number) {
    setPage(n);
    document.getElementById("products")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="space-y-4">
      <section id="nitya" className="scroll-mt-36 rounded-3xl border border-line bg-paper p-4 shadow-sm">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h2 className="text-base font-extrabold text-leaf">నిత్యావసరాలు</h2>
          {dirty ? (
            <button type="button" onClick={onReset} className="inline-flex min-h-10 items-center rounded-full bg-gold-soft px-3 text-xs font-extrabold text-danger">
              Reset filters
            </button>
          ) : null}
        </div>
        <PillGrid>
          {QUICK.map((c) => (
            <Pill key={c.id} active={catId === c.id} label={c.te} count={categoryCounts[c.id] ?? 0} onClick={() => pickCat(c.id)} />
          ))}
        </PillGrid>
      </section>

      <section id="shelves" className="scroll-mt-36 rounded-3xl border border-line bg-paper p-4 shadow-sm">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-base font-extrabold text-leaf">సరుకుల విభాగాలు</h2>
          <p className="text-xs font-extrabold text-gold">ఎంచుకున్నది: <span className="text-leaf">{active.te}</span></p>
        </div>
        <PillGrid>
          {SHELVES.map((c) => {
            const Icon = ICONS[c.id] ?? LayoutGrid;
            return (
              <Pill key={c.id} active={catId === c.id} label={c.te} count={categoryCounts[c.id] ?? 0} icon={Icon} onClick={() => pickCat(c.id)} />
            );
          })}
        </PillGrid>
      </section>

      <section id="brands" className="scroll-mt-36 rounded-3xl border border-line bg-paper p-4 shadow-sm">
        <div className="mb-3 flex flex-wrap items-end justify-between gap-2">
          <h2 className="text-base font-extrabold text-leaf">
            {catId === "ALL" || catId === "N_ALL" ? `అన్ని బ్రాండ్లు (${availableBrands.length})` : `${active.te} బ్రాండ్లు (${availableBrands.length})`}
          </h2>
          <p className="text-xs font-bold text-leaf">{availableBrands.length} Brands · {matching.length} Items</p>
        </div>
        <PillGrid>
          <Pill active={brand === "ALL"} label="All Brands" count={matching.length} onClick={() => { onBrand("ALL"); setPage(1); }} />
          {availableBrands.map((b) => (
            <Pill
              key={b}
              active={brand === b}
              label={b}
              count={matching.filter((p) => p.brand === b).length}
              onClick={() => { onBrand(b); setPage(1); }}
            />
          ))}
        </PillGrid>
      </section>

      <section id="products" className="scroll-mt-36 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-paper px-4 py-3">
          <div>
            <h2 className="text-base font-extrabold text-leaf">
              ఉత్పత్తులు <span className="text-sm text-gold">({filtered.length})</span>
            </h2>
            <p className="text-xs font-semibold text-muted">
              {filtered.length === 0
                ? "No matching products."
                : `Showing ${start + 1}–${Math.min(start + PAGE_SIZE, filtered.length)} of ${filtered.length}`}
            </p>
          </div>
          <label className="flex items-center gap-2 text-xs font-bold text-muted">
            Sort
            <select
              value={sort}
              onChange={(e) => { setSort(e.target.value as SortMode); setPage(1); }}
              className="min-h-11 rounded-xl border border-line bg-cream px-3 text-sm font-extrabold text-leaf"
            >
              <option value="AZ">Name A–Z</option>
              <option value="ZA">Name Z–A</option>
              <option value="PRICE_LOW">Price Low–High</option>
              <option value="PRICE_HIGH">Price High–Low</option>
              <option value="SKU">SKU</option>
            </select>
          </label>
        </div>

        {pageItems.length === 0 ? (
          <p className="rounded-2xl border border-line bg-paper p-8 text-center text-sm text-muted">ఈ ఫిల్టర్‌కు ఉత్పత్తులు లేవు. Reset filters నొక్కండి.</p>
        ) : (
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 xl:grid-cols-4">
            {pageItems.map((p) => (
              <article key={p.id} className="vn-card flex flex-col justify-between rounded-2xl border border-line bg-paper p-3 shadow-sm">
                <div>
                  <div className="mb-2 flex items-center justify-between gap-1">
                    <span className="rounded-md bg-cream px-1.5 py-0.5 text-xs font-extrabold text-leaf">SKU #{p.id}</span>
                    <span className="rounded-full bg-leaf px-2 py-0.5 text-xs font-bold text-paper">Organic</span>
                  </div>
                  <div className="flex items-center justify-between gap-1">
                    <p className="truncate text-xs font-extrabold uppercase tracking-wide text-gold">{p.brand}</p>
                    <span className="shrink-0 rounded-md bg-gold-soft px-2 py-0.5 text-xs font-extrabold text-ink">{p.qty}</span>
                  </div>
                  <h3 className="mt-1 line-clamp-2 text-sm font-extrabold leading-snug text-ink">{p.name}</h3>
                  <p className="mt-0.5 truncate text-xs font-semibold text-leaf">{p.teluguName}</p>
                </div>
                <div className="mt-3 border-t border-line pt-2">
                  <p className="text-base font-extrabold tabular-nums text-ink">₹{p.price}</p>
                  <div className="mt-2">
                    <QtyControl id={p.id} block />
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-line bg-paper p-3">
          <p className="text-xs font-bold text-muted">Page {safePage} of {totalPages}</p>
          {totalPages > 1 ? (
            <div className="flex flex-wrap items-center gap-1">
              <button type="button" disabled={safePage === 1} onClick={() => go(safePage - 1)} className="inline-flex min-h-11 items-center rounded-full bg-cream px-3 text-xs font-extrabold text-leaf disabled:opacity-40">
                ← Prev
              </button>
              {pageWindow(safePage, totalPages).map((n, i, arr) => {
                const prev = arr[i - 1];
                return (
                  <span key={n} className="flex items-center gap-1">
                    {prev && n - prev > 1 ? <span className="px-1 text-muted">…</span> : null}
                    <button
                      type="button"
                      onClick={() => go(n)}
                      className={`inline-flex size-11 items-center justify-center rounded-full text-xs font-extrabold ${n === safePage ? "bg-leaf text-paper" : "bg-cream text-leaf"}`}
                    >
                      {n}
                    </button>
                  </span>
                );
              })}
              <button type="button" disabled={safePage === totalPages} onClick={() => go(safePage + 1)} className="inline-flex min-h-11 items-center rounded-full bg-leaf px-3 text-xs font-extrabold text-paper disabled:opacity-40">
                Next →
              </button>
            </div>
          ) : (
            <p className="text-xs font-bold text-muted">All {filtered.length} items</p>
          )}
        </div>
      </section>
    </div>
  );
}

function pageWindow(current: number, total: number): number[] {
  const pages = new Set<number>([1, total, current - 2, current - 1, current, current + 1, current + 2]);
  return [...pages].filter((p) => p >= 1 && p <= total).sort((a, b) => a - b);
}

function PillGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">{children}</div>;
}

function Pill({
  active,
  label,
  count,
  onClick,
  icon: Icon,
}: {
  active: boolean;
  label: string;
  count: number;
  onClick: () => void;
  icon?: LucideIcon;
}) {
  return (
    <button
      type="button"
      title={label}
      onClick={onClick}
      className={`flex min-h-11 items-center justify-between gap-2 rounded-full border px-3 text-left text-xs font-bold ${active ? "border-leaf bg-leaf text-paper" : "border-line bg-cream text-leaf"}`}
    >
      <span className="flex min-w-0 items-center gap-1.5">
        {Icon ? <Icon className="size-3.5 shrink-0 text-gold" /> : null}
        <span className="truncate">{label}</span>
      </span>
      <span className={`shrink-0 rounded-full px-1.5 py-0.5 text-xs font-extrabold tabular-nums ${active ? "bg-gold text-ink" : "bg-paper text-muted"}`}>{count}</span>
    </button>
  );
}
