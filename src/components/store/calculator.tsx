import { Calculator, ChevronDown } from "lucide-react";
import { useState } from "react";
import { NITYA_TABS, inr, nityaItems, payable, type NityaItem } from "@/lib/commerce";
import { openBasket, useShop } from "@/lib/cart-store";
import { QtyControl } from "@/components/store/qty-control";

export function NityaCalculator({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const [tab, setTab] = useState<(typeof NITYA_TABS)[number]["id"]>("ALL");
  const cart = useShop((s) => s.cart);
  const mode = useShop((s) => s.mode);
  const km = useShop((s) => s.km);
  const bill = payable(cart, mode, parseFloat(km) || 0);
  const rows = tab === "ALL" ? nityaItems : nityaItems.filter((i) => i.cat === tab);

  return (
    <section id="calculator" className="scroll-mt-36 overflow-hidden rounded-3xl border border-gold/40 bg-paper shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-gold px-4 py-3 text-ink">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-leaf text-gold">
            <Calculator className="size-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-extrabold sm:text-base">నిత్యావసరాలు — Monthly Calculator</h2>
            <p className="text-xs font-bold">పరిమాణం టైప్ చేయండి లేదా +/− తో మార్చండి</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-paper px-3 py-1 text-sm font-extrabold tabular-nums text-leaf">₹{inr(bill.sub, 0)}</span>
          <button type="button" onClick={onToggle} className="inline-flex min-h-11 items-center gap-1 rounded-full bg-leaf px-3 text-xs font-extrabold text-paper">
            <ChevronDown className={`size-4 transition ${open ? "rotate-180" : ""}`} />
            {open ? "Hide" : "Open Calculator"}
          </button>
        </div>
      </div>
      {open ? (
        <div className="space-y-3 bg-leaf p-3 text-paper sm:p-4">
          <div className="flex gap-2 overflow-x-auto pb-1">
            {NITYA_TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={`shrink-0 rounded-full px-3 py-2 text-xs font-extrabold ${tab === t.id ? "bg-gold text-ink" : "bg-paper/10 text-paper"}`}
              >
                {t.te}
              </button>
            ))}
          </div>
          <div className="grid max-h-[28rem] grid-cols-1 gap-2 overflow-y-auto xl:grid-cols-2">
            {rows.map((item) => (
              <NityaRow key={item.id} item={item} />
            ))}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-paper/20 pt-2 text-sm">
            <p>
              ఎంచుకున్నవి: <strong className="text-gold">{bill.items}</strong> · <strong>{bill.weight} kg</strong>
            </p>
            <button type="button" onClick={openBasket} className="inline-flex min-h-11 items-center rounded-full bg-gold px-4 text-sm font-extrabold text-ink">
              Calculator → Basket
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function NityaRow({ item }: { item: NityaItem }) {
  const [variantId, setVariantId] = useState(item.defaultId);
  const active = item.variants.find((v) => v.id === variantId) ?? item.variants[0];
  return (
    <div className="flex flex-col gap-2 rounded-2xl border border-leaf/10 bg-paper p-3 text-ink sm:flex-row sm:items-center">
      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex items-center justify-between gap-2">
          <p className="truncate text-sm font-extrabold text-leaf">{item.te}</p>
          <span className="shrink-0 rounded-full bg-gold-soft px-2 py-0.5 text-xs font-extrabold text-ink">{item.variants.length} రకాలు</span>
        </div>
        <select
          value={active.id}
          onChange={(e) => setVariantId(Number(e.target.value))}
          className="min-h-11 w-full rounded-lg border border-line bg-cream px-2 text-xs font-bold"
        >
          {item.variants.map((v) => (
            <option key={v.id} value={v.id}>
              {v.name} ({v.brand}) [{v.qty}] — ₹{v.price}
            </option>
          ))}
        </select>
      </div>
      <QtyControl id={active.id} block />
    </div>
  );
}
