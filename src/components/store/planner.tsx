import { ChevronDown, Plus, RotateCcw, Users, X } from "lucide-react";
import { useMemo, useState } from "react";
import {
  EMPTY_FAMILY,
  autoFamilySlots,
  familyHeadcount,
  products,
  type FamilyCounts,
  type FamilySlot,
  type Product,
} from "@/lib/commerce";
import { useShop } from "@/lib/cart-store";

const AGE = [
  { key: "Child", label: "1–5 సం." },
  { key: "Teen", label: "6–17 సం." },
  { key: "Adult", label: "18–55 సం." },
  { key: "Senior", label: "56+ సం." },
] as const;

type Extra = { id: number; count: number };

export function FamilyPlanner({ open, onToggle }: { open: boolean; onToggle: () => void }) {
  const [counts, setCounts] = useState<FamilyCounts>(EMPTY_FAMILY);
  const [picked, setPicked] = useState<Record<string, number>>({});
  const [extras, setExtras] = useState<Extra[]>([]);
  const [manualQ, setManualQ] = useState("");
  const [manualId, setManualId] = useState<number | "">("");
  const [manualQty, setManualQty] = useState(1);
  const add = useShop((s) => s.add);

  const head = familyHeadcount(counts);
  const auto = useMemo(() => autoFamilySlots(counts), [counts]);

  const manualSlots: FamilySlot[] = extras.flatMap((ex) => {
    const product = products.find((p) => p.id === ex.id);
    if (!product) return [];
    return [{
      slotKey: `manual_${ex.id}`,
      label: product.name,
      qtyText: `${ex.count} × ${product.qty}`,
      count: ex.count,
      variants: [product],
      defaultProductId: product.id,
    }];
  });

  const slots = [...manualSlots, ...auto];

  const manualOptions = useMemo(() => {
    const q = manualQ.trim().toLowerCase();
    if (q.length < 2) return [] as Product[];
    return products
      .filter((p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || p.teluguName.toLowerCase().includes(q))
      .slice(0, 30);
  }, [manualQ]);

  function setCount(key: keyof FamilyCounts, value: number) {
    setCounts((c) => ({ ...c, [key]: Math.max(0, Math.min(20, value || 0)) }));
  }

  function chosenId(slot: FamilySlot) {
    const want = picked[slot.slotKey] ?? slot.defaultProductId;
    return slot.variants.some((v) => v.id === want) ? want : slot.variants[0].id;
  }

  function addManual() {
    const id = typeof manualId === "number" ? manualId : manualOptions[0]?.id;
    if (!id) return;
    const qty = Math.max(1, manualQty || 1);
    setExtras((list) => {
      const hit = list.find((e) => e.id === id);
      if (hit) return list.map((e) => (e.id === id ? { ...e, count: e.count + qty } : e));
      return [...list, { id, count: qty }];
    });
  }

  function applyAll() {
    for (const slot of slots) add(chosenId(slot), slot.count);
  }

  return (
    <section id="planner" className="scroll-mt-36 overflow-hidden rounded-3xl border border-leaf/25 bg-paper shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-leaf px-4 py-3 text-paper">
        <div className="flex min-w-0 items-center gap-3">
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-paper/15 text-gold">
            <Users className="size-5" />
          </div>
          <div className="min-w-0">
            <h2 className="text-sm font-extrabold sm:text-base">కుటుంబ నెలవారీ నిత్యావసరాల అంచనా</h2>
            <p className="text-xs text-gold-soft">వయస్సు నమోదు చేసి, ప్రతి బాక్స్‌లో బ్రాండ్ / సైజ్ ఎంచుకోండి</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-paper/15 px-3 py-1 text-xs font-extrabold text-gold">{head.total} సభ్యులు</span>
          <button
            type="button"
            onClick={() => {
              setCounts(EMPTY_FAMILY);
              setPicked({});
              setExtras([]);
            }}
            className="inline-flex min-h-11 items-center gap-1 rounded-full bg-gold px-3 text-xs font-extrabold text-ink"
          >
            <RotateCcw className="size-3.5" /> Reset
          </button>
          <button type="button" onClick={onToggle} className="inline-flex min-h-11 items-center gap-1 rounded-full bg-leaf-soft px-3 text-xs font-extrabold text-leaf">
            <ChevronDown className={`size-4 transition ${open ? "rotate-180" : ""}`} />
            {open ? "Hide" : "Open Planner"}
          </button>
        </div>
      </div>

      {open ? (
        <div className="space-y-3 border-t border-line bg-cream p-3 sm:p-4">
          <div className="grid gap-3 lg:grid-cols-2">
            <AgeCard title="మగవాళ్ళు" tone="leaf" prefix="m" total={head.males} counts={counts} onChange={setCount} />
            <AgeCard title="ఆడవాళ్లు" tone="gold" prefix="f" total={head.females} counts={counts} onChange={setCount} />
          </div>

          <div className="flex flex-col gap-2 rounded-2xl border border-line bg-gold-soft p-3 sm:flex-row sm:items-center">
            <p className="text-xs font-extrabold text-leaf">మరిన్ని సరుకులు</p>
            <input
              value={manualQ}
              onChange={(e) => {
                setManualQ(e.target.value);
                setManualId("");
              }}
              placeholder="ఉత్పత్తి వెతకండి (2 అక్షరాలు)"
              className="min-h-11 flex-1 rounded-xl border border-line bg-paper px-3 text-sm"
            />
            <select
              value={manualId}
              onChange={(e) => setManualId(e.target.value ? Number(e.target.value) : "")}
              className="min-h-11 min-w-0 flex-1 rounded-xl border border-line bg-paper px-2 text-sm"
            >
              <option value="">{manualOptions.length ? "ఎంచుకోండి" : "ముందు వెతకండి"}</option>
              {manualOptions.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.brand}) [{p.qty}] — ₹{p.price}
                </option>
              ))}
            </select>
            <input
              inputMode="numeric"
              value={manualQty}
              onChange={(e) => setManualQty(Math.max(1, Number(e.target.value) || 1))}
              className="min-h-11 w-full rounded-xl border border-line bg-paper px-2 text-center text-sm font-extrabold sm:w-20"
            />
            <button type="button" onClick={addManual} className="inline-flex min-h-11 items-center justify-center gap-1 rounded-xl bg-gold px-4 text-sm font-extrabold text-ink">
              <Plus className="size-4" /> Add
            </button>
          </div>

          {head.total === 0 ? (
            <p className="rounded-2xl border border-line bg-paper p-4 text-sm text-muted">కుటుంబ సభ్యుల సంఖ్య నమోదు చేయండి.</p>
          ) : (
            <div className="grid max-h-[28rem] grid-cols-1 gap-2 overflow-y-auto sm:grid-cols-2 xl:grid-cols-3">
              {slots.map((slot) => {
                const id = chosenId(slot);
                const active = slot.variants.find((v) => v.id === id) ?? slot.variants[0];
                const manual = slot.slotKey.startsWith("manual_");
                return (
                  <div key={slot.slotKey} className={`flex flex-col gap-2 rounded-2xl border p-3 ${manual ? "border-gold bg-gold-soft" : "border-line bg-paper"}`}>
                    <div className="flex items-start justify-between gap-2">
                      <p className="text-sm font-extrabold text-ink">{slot.label}</p>
                      <span className="shrink-0 rounded-full bg-leaf-soft px-2 py-0.5 text-xs font-extrabold text-leaf">{slot.qtyText}</span>
                    </div>
                    <select
                      value={id}
                      onChange={(e) => setPicked((m) => ({ ...m, [slot.slotKey]: Number(e.target.value) }))}
                      className="min-h-11 w-full rounded-lg border border-line bg-cream px-2 text-xs font-bold"
                    >
                      {slot.variants.map((v) => (
                        <option key={v.id} value={v.id}>
                          {v.name} ({v.brand}) [{v.qty}] — ₹{v.price}
                        </option>
                      ))}
                    </select>
                    <div className="flex items-center justify-between gap-2 border-t border-line pt-2">
                      <p className="text-xs font-extrabold tabular-nums text-gold">
                        {slot.count} × ₹{active.price} = ₹{slot.count * active.price}
                      </p>
                      <div className="flex items-center gap-1">
                        <button type="button" onClick={() => add(active.id, slot.count)} className="inline-flex min-h-9 items-center rounded-full bg-leaf px-3 text-xs font-extrabold text-paper">
                          + Add
                        </button>
                        {manual ? (
                          <button type="button" aria-label="Remove" onClick={() => setExtras((list) => list.filter((e) => `manual_${e.id}` !== slot.slotKey))} className="inline-flex size-9 items-center justify-center text-danger">
                            <X className="size-4" />
                          </button>
                        ) : null}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          <button type="button" onClick={applyAll} disabled={slots.length === 0} className="inline-flex min-h-12 w-full items-center justify-center rounded-2xl bg-leaf px-4 text-sm font-extrabold text-paper disabled:opacity-40">
            Create Monthly Plan & Add All to Basket
          </button>
        </div>
      ) : null}
    </section>
  );
}

function AgeCard({
  title,
  tone,
  prefix,
  total,
  counts,
  onChange,
}: {
  title: string;
  tone: "leaf" | "gold";
  prefix: "m" | "f";
  total: number;
  counts: FamilyCounts;
  onChange: (key: keyof FamilyCounts, value: number) => void;
}) {
  return (
    <div className="rounded-2xl border border-line bg-paper p-3">
      <div className="mb-2 flex items-center justify-between">
        <p className="text-sm font-extrabold text-leaf">{title}</p>
        <span className={`rounded-full px-2 py-0.5 text-xs font-extrabold ${tone === "leaf" ? "bg-leaf-soft text-leaf" : "bg-gold-soft text-ink"}`}>మొత్తం: {total}</span>
      </div>
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {AGE.map((age) => {
          const key = `${prefix}${age.key}` as keyof FamilyCounts;
          return (
            <label key={key} className="rounded-xl border border-line bg-cream p-2 text-center">
              <span className="block text-xs font-bold text-muted">{age.label}</span>
              <input
                inputMode="numeric"
                value={counts[key]}
                onChange={(e) => onChange(key, Number(e.target.value))}
                className="mt-1 min-h-11 w-full rounded-lg border border-line bg-paper text-center text-base font-extrabold"
              />
            </label>
          );
        })}
      </div>
    </div>
  );
}
