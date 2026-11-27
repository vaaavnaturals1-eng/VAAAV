import { LocateFixed, MessageCircle, Minus, Plus, RotateCcw, ShoppingBasket } from "lucide-react";
import { useState } from "react";
import {
  AREAS,
  WHATSAPP_PHONE,
  inr,
  modeLabel,
  payable,
  roadKmFromMusheerabad,
  type DeliveryMode,
} from "@/lib/commerce";
import { useShop } from "@/lib/cart-store";

const MODES: { id: DeliveryMode; label: string }[] = [
  { id: "HYD_PORTER", label: "Hyd Porter" },
  { id: "KMR_PICKUP", label: "KMR Pickup" },
  { id: "KMR_DOOR", label: "KMR Delivery" },
];

export function BasketPanel({ onClose }: { onClose?: () => void }) {
  const cart = useShop((s) => s.cart);
  const name = useShop((s) => s.name);
  const phone = useShop((s) => s.phone);
  const address = useShop((s) => s.address);
  const landmark = useShop((s) => s.landmark);
  const km = useShop((s) => s.km);
  const mode = useShop((s) => s.mode);
  const add = useShop((s) => s.add);
  const setQty = useShop((s) => s.setQty);
  const clearCart = useShop((s) => s.clearCart);
  const setField = useShop((s) => s.setField);
  const setMode = useShop((s) => s.setMode);
  const setKm = useShop((s) => s.setKm);

  const [error, setError] = useState("");
  const [errorField, setErrorField] = useState("");
  const [lookup, setLookup] = useState<"idle" | "loading" | "miss">("idle");
  const [gpsNote, setGpsNote] = useState("");

  const bill = payable(cart, mode, parseFloat(km) || 0);
  const fieldClass = (field: string) =>
    `min-h-11 w-full rounded-xl border bg-cream px-3 text-base text-ink outline-none focus:border-leaf ${errorField === field ? "border-danger" : "border-line"}`;

  async function findKm() {
    const q = landmark.trim();
    if (q.length < 3) {
      setErrorField("landmark");
      setError("దయచేసి Landmark / Area పేరు నమోదు చేయండి.");
      return;
    }
    setLookup("loading");
    setError("");
    try {
      const res = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&limit=1&q=${encodeURIComponent(`${q}, Hyderabad, Telangana, India`)}`,
      );
      const data = (await res.json()) as { lat: string; lon: string }[];
      if (data?.[0]) {
        setKm(String(roadKmFromMusheerabad(parseFloat(data[0].lat), parseFloat(data[0].lon))));
        setLookup("idle");
        setErrorField("");
      } else {
        setLookup("miss");
      }
    } catch {
      setLookup("miss");
    }
  }

  function useGps() {
    if (!navigator.geolocation) {
      setGpsNote("ఈ ఫోన్‌లో GPS లేదు. ఏరియా ఎంచుకోండి.");
      return;
    }
    setGpsNote("చూస్తున్నాం…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setKm(String(roadKmFromMusheerabad(pos.coords.latitude, pos.coords.longitude)));
        setGpsNote("ముషీరాబాద్ నుండి దూరం సెట్ అయింది.");
        setErrorField("");
      },
      () => setGpsNote("లొకేషన్ అనుమతి లేదు. ఏరియా ఎంచుకోండి లేదా KM టైప్ చేయండి."),
      { enableHighAccuracy: true, timeout: 8000 },
    );
  }

  function placeOrder() {
    if (bill.items === 0) {
      setErrorField("cart");
      setError("దయచేసి ముందుగా బాస్కెట్‌లో సరుకులు జోడించండి.");
      return;
    }
    if (!name.trim()) {
      setErrorField("name");
      setError("దయచేసి మీ పేరు నమోదు చేయండి.");
      return;
    }
    if (phone.length !== 10) {
      setErrorField("phone");
      setError("దయచేసి 10 అంకెల ఫోన్ నంబర్ నమోదు చేయండి.");
      return;
    }
    if (mode !== "KMR_PICKUP" && !address.trim()) {
      setErrorField("address");
      setError("దయచేసి పూర్తి చిరునామా నమోదు చేయండి.");
      return;
    }
    if (mode === "HYD_PORTER" && !(parseFloat(km) > 0)) {
      setErrorField("km");
      setError("హైదరాబాద్ డెలివరీకి దూరం (KM) నమోదు చేయండి.");
      return;
    }
    setError("");
    setErrorField("");
    const lines = [
      "*VAAAV NATURALS - STORE ORDER BILL*",
      `Name: ${name.trim()}`,
      `Phone: ${phone}`,
      `Address: ${address.trim() || "Kamareddy Shop Pickup"}`,
      `Mode: ${modeLabel(mode)}`,
      mode === "HYD_PORTER" ? `Distance: ${km} km` : "",
      `Weight: ${bill.weight} kg`,
      "--------------------------------",
      ...bill.lines.map((row, i) => `${i + 1}. ${row.product.name} [${row.product.qty}] x ${row.qty} = Rs.${row.line}`),
      "--------------------------------",
      `Subtotal: Rs.${inr(bill.sub)}`,
      `Slab Discount (${bill.rate}%): - Rs.${inr(bill.discount)}`,
      `Delivery: + Rs.${inr(bill.delivery)}`,
      `*NET PAYABLE: Rs.${inr(bill.total)}*`,
      "--------------------------------",
      "Pre-Paid Order • Porter Dispatch daily 6:00 PM",
    ].filter(Boolean);
    window.open(`https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}&text=${encodeURIComponent(lines.join("\n"))}`, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="flex h-full flex-col bg-paper">
      <div className="flex items-center justify-between gap-2 bg-leaf px-4 py-3 text-paper">
        <div className="flex min-w-0 items-center gap-2">
          <ShoppingBasket className="size-5 shrink-0 text-gold" />
          <h2 className="truncate text-base font-extrabold">Your Basket ({bill.items})</h2>
        </div>
        <div className="flex items-center gap-2">
          <span className="rounded-full bg-paper/15 px-2 py-1 text-xs font-bold tabular-nums">{bill.weight} kg</span>
          <button type="button" onClick={() => bill.items && clearCart()} className="inline-flex min-h-9 items-center gap-1 rounded-full bg-danger px-3 text-xs font-extrabold text-paper">
            <RotateCcw className="size-3.5" /> Reset
          </button>
          {onClose ? (
            <button type="button" onClick={onClose} className="inline-flex min-h-9 items-center rounded-full bg-paper/15 px-3 text-xs font-extrabold">
              Close
            </button>
          ) : null}
        </div>
      </div>

      <div className="min-h-0 flex-1 space-y-3 overflow-y-auto bg-cream/70 p-3">
        {bill.lines.length === 0 ? (
          <p className="py-8 text-center text-sm text-muted">Your Basket is empty. ఉత్పత్తులను జోడించండి.</p>
        ) : (
          bill.lines.map((row) => (
            <div key={row.product.id} className="flex items-center justify-between gap-2 rounded-2xl border border-line bg-paper p-2.5">
              <div className="min-w-0">
                <p className="truncate text-sm font-extrabold text-ink">{row.product.name}</p>
                <p className="truncate text-xs text-muted">
                  {row.product.brand} · {row.product.qty} · ₹{row.product.price}
                </p>
              </div>
              <div className="flex shrink-0 items-center gap-1">
                <button type="button" aria-label="Decrease" onClick={() => add(row.product.id, -1)} className="inline-flex size-9 items-center justify-center rounded-full bg-cream">
                  <Minus className="size-4" />
                </button>
                <input
                  aria-label="Quantity"
                  inputMode="numeric"
                  className="w-8 bg-transparent text-center text-sm font-extrabold tabular-nums outline-none"
                  value={row.qty}
                  onChange={(e) => setQty(row.product.id, Number(e.target.value))}
                />
                <button type="button" aria-label="Increase" onClick={() => add(row.product.id, 1)} className="inline-flex size-9 items-center justify-center rounded-full bg-cream">
                  <Plus className="size-4" />
                </button>
                <span className="w-14 text-right text-sm font-extrabold tabular-nums">₹{row.line}</span>
              </div>
            </div>
          ))
        )}

        <div className="space-y-2 rounded-2xl border border-line bg-paper p-3">
          <div className="flex items-center justify-between gap-2">
            <p className="text-xs font-extrabold text-leaf">కస్టమర్ & డెలివరీ వివరాలు *</p>
            {error ? <p className="text-right text-xs font-bold text-danger">{error}</p> : null}
          </div>
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
            <input className={fieldClass("name")} placeholder="మీ పేరు (Name)*" value={name} onChange={(e) => { setField("name", e.target.value); setErrorField(""); }} />
            <input className={fieldClass("phone")} inputMode="numeric" maxLength={10} placeholder="ఫోన్ (10 అంకెలు)*" value={phone} onChange={(e) => { setField("phone", e.target.value.replace(/\D/g, "").slice(0, 10)); setErrorField(""); }} />
          </div>
          <div className="grid grid-cols-3 gap-1">
            {MODES.map((m) => {
              const active = mode === m.id;
              return (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`min-h-11 rounded-xl border px-1 text-xs font-extrabold ${active ? "border-leaf bg-leaf text-paper" : "border-line bg-paper text-ink"}`}
                >
                  {m.label}
                </button>
              );
            })}
          </div>

          {mode === "HYD_PORTER" ? (
            <div className="space-y-2 rounded-xl border border-line bg-cream p-2">
              <div className="flex items-center justify-between gap-2 text-xs font-bold text-leaf">
                <span>ముషీరాబాద్ నుండి దూరం</span>
                <button type="button" onClick={useGps} className="inline-flex min-h-9 items-center gap-1 rounded-lg bg-leaf px-2 text-xs font-extrabold text-paper">
                  <LocateFixed className="size-3.5" /> GPS
                </button>
              </div>
              <div className="flex gap-1">
                <input className={fieldClass("landmark")} placeholder="Landmark / Area" value={landmark} onChange={(e) => { setField("landmark", e.target.value); setErrorField(""); }} />
                <button type="button" onClick={() => void findKm()} className="inline-flex min-h-11 shrink-0 items-center rounded-xl bg-gold px-3 text-xs font-extrabold text-ink">
                  {lookup === "loading" ? "…" : "Find KM"}
                </button>
              </div>
              {lookup === "miss" ? <p className="text-xs font-semibold text-danger">దొరకలేదు. ఏరియా ఎంచుకోండి లేదా KM టైప్ చేయండి.</p> : null}
              {gpsNote ? <p className="text-xs text-muted">{gpsNote}</p> : null}
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                <select
                  className="min-h-11 rounded-xl border border-line bg-paper px-2 text-sm"
                  value={AREAS.some((a) => a.km === km) ? km : ""}
                  onChange={(e) => {
                    if (e.target.value) setKm(e.target.value);
                    setErrorField("");
                  }}
                >
                  <option value="">ఏరియా ఎంచుకోండి</option>
                  {AREAS.map((a) => (
                    <option key={a.km} value={a.km}>{a.label}</option>
                  ))}
                </select>
                <input className={fieldClass("km")} inputMode="decimal" placeholder="KM*" value={km} onChange={(e) => { setKm(e.target.value.replace(/[^\d.]/g, "")); setErrorField(""); }} />
              </div>
              <p className="flex justify-between text-xs font-bold text-leaf">
                <span>{bill.porter.vehicle}</span>
                <span className="tabular-nums">Base ₹{bill.porter.base} + ₹{bill.porter.perKm}/km</span>
              </p>
            </div>
          ) : null}

          <textarea className={`${fieldClass("address")} min-h-20 resize-none py-2`} rows={2} placeholder="పూర్తి డెలివరీ చిరునామా (ఇంటి నం., ఏరియా)*" value={address} onChange={(e) => { setField("address", e.target.value); setErrorField(""); }} />

          <div className="space-y-1 rounded-xl border border-line bg-cream p-3 text-sm">
            <Row label="Subtotal" value={`₹${inr(bill.sub)}`} />
            <Row label={`Slab Discount (${bill.rate}%)`} value={`− ₹${inr(bill.discount)}`} gold />
            <Row label={bill.porter.label} value={`+ ₹${inr(bill.delivery)}`} />
            <div className="flex items-center justify-between border-t border-line pt-2 text-base font-extrabold text-leaf">
              <span>Total to Pay</span>
              <span className="tabular-nums">₹{inr(bill.total)}</span>
            </div>
          </div>
        </div>
      </div>

      <div className="border-t border-line bg-paper p-3">
        <button type="button" onClick={placeOrder} className="inline-flex min-h-12 w-full flex-col items-center justify-center rounded-2xl bg-leaf text-paper">
          <span className="inline-flex items-center gap-2 text-sm font-extrabold">
            <MessageCircle className="size-5 text-gold" /> Order on WhatsApp
          </span>
          <span className="text-xs font-semibold text-gold-soft">వాట్సాప్ ద్వారా ఆర్డర్ చేయండి (Pre-Paid)</span>
        </button>
      </div>
    </div>
  );
}

function Row({ label, value, gold = false }: { label: string; value: string; gold?: boolean }) {
  return (
    <div className={`flex items-center justify-between ${gold ? "font-bold text-gold" : "text-muted"}`}>
      <span>{label}</span>
      <span className="font-bold tabular-nums text-ink">{value}</span>
    </div>
  );
}
