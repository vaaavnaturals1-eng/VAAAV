import { Minus, Plus } from "lucide-react";
import { useShop } from "@/lib/cart-store";

export function QtyControl({ id, block = false }: { id: number; block?: boolean }) {
  const qty = useShop((s) => Number(s.cart[id]) || 0);
  const add = useShop((s) => s.add);
  const setQty = useShop((s) => s.setQty);

  if (qty <= 0) {
    return (
      <button
        type="button"
        onClick={() => add(id, 1)}
        className={`inline-flex min-h-11 items-center justify-center rounded-full border-2 border-leaf px-4 text-sm font-extrabold text-leaf transition hover:bg-leaf hover:text-paper ${block ? "w-full" : ""}`}
      >
        + ADD
      </button>
    );
  }

  return (
    <div className={`inline-flex items-center overflow-hidden rounded-full bg-leaf text-paper ${block ? "w-full justify-between" : ""}`}>
      <button type="button" aria-label="Decrease" onClick={() => add(id, -1)} className="inline-flex size-11 items-center justify-center">
        <Minus className="size-4" />
      </button>
      <input
        aria-label="Quantity"
        inputMode="numeric"
        className="w-8 bg-transparent text-center text-sm font-extrabold tabular-nums text-paper outline-none"
        value={qty}
        onChange={(e) => setQty(id, Number(e.target.value))}
      />
      <button type="button" aria-label="Increase" onClick={() => add(id, 1)} className="inline-flex size-11 items-center justify-center">
        <Plus className="size-4" />
      </button>
    </div>
  );
}
