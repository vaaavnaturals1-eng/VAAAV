import { X } from "lucide-react";
import { useEffect } from "react";
import { SLABS } from "@/lib/commerce";
import { useShop } from "@/lib/cart-store";

function useEscape(onClose: () => void, active: boolean) {
  useEffect(() => {
    if (!active) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, onClose]);
}

export function NoticeModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const setNoticeSeen = useShop((s) => s.setNoticeSeen);
  useEscape(onClose, open);
  if (!open) return null;

  const close = () => {
    setNoticeSeen(true);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/70 p-3 sm:items-center" onClick={(e) => e.target === e.currentTarget && close()}>
      <div role="dialog" aria-modal="true" aria-labelledby="notice-title" className="max-h-[90dvh] w-full max-w-lg overflow-y-auto rounded-3xl border-2 border-leaf/30 bg-paper p-5 shadow-xl">
        <div className="flex items-start justify-between gap-3 border-b border-line pb-3">
          <div className="flex items-center gap-3">
            <div className="flex size-11 items-center justify-center rounded-xl bg-leaf text-sm font-extrabold text-gold">VN</div>
            <div>
              <h2 id="notice-title" className="text-lg font-extrabold text-leaf">VAAAV NATURALS</h2>
              <p className="text-xs font-semibold text-gold">100% Organic & Natural Digital Showroom</p>
            </div>
          </div>
          <button type="button" aria-label="Close notice" onClick={close} className="inline-flex size-11 items-center justify-center rounded-full bg-cream text-ink">
            <X className="size-5" />
          </button>
        </div>
        <div className="mt-3 space-y-3 text-sm leading-relaxed">
          <p className="rounded-2xl border border-leaf/20 bg-leaf-soft p-3 font-bold text-ink">
            భాగ్యనగర్ / హైదరాబాద్ / సికింద్రాబాద్ / సైబరాబాద్ వాసులకు మన ఆర్గానిక్ ఉత్పత్తుల సేవలు ప్రారంభం అయ్యాయి.
          </p>
          <div className="rounded-2xl border border-gold/40 bg-gold-soft p-3 text-ink">
            <strong className="mb-1 block">గమనిక:</strong>
            Organic Produce ధర ఎక్కువై భారం, తోడుగా Customer లకు Door Delivery రవాణా చార్జీలు భారం అవుతున్నాయి; అనే ఉద్దేశంతో మనకొరకు మనం Discount లను ప్రవేశపెట్టుకున్నాము. Compensation ఆధారంగా Comfort feel అవుదాం, మీ కృషి అవసరం. మున్ముందు Natural Farming వి మరిన్ని ఉత్పత్తులు అందించడానికి ఇదే మన తొలిమెట్టు — ధన్యవాదములు.
          </div>
          <div className="rounded-2xl border border-danger/20 bg-cream p-3 text-ink">
            <strong className="mb-1 block text-danger">ఆర్డర్ & డెలివరీ నియమాలు</strong>
            <ul className="list-disc space-y-1 pl-4">
              <li>ప్రస్తుతం <strong>Pre Paid Order</strong> పద్ధతిలో పని చేస్తున్నాము.</li>
              <li>సరుకుల లభ్యత చూసి <strong>confirmation తీసుకున్న తర్వాత</strong> డెలివరీ అవుతుంది.</li>
              <li>ప్రతి రోజు <strong>6:00 PM తర్వాత</strong> సరుకులు <strong>Porter</strong> ద్వారా డోర్ డెలివరీకి వెళ్తాయి.</li>
              <li>అనుకోని పరిస్థితులలో డెలివరీకి <strong>1 నుంచి 2 రోజులు</strong> పట్టవచ్చు.</li>
            </ul>
          </div>
          <p className="rounded-2xl border border-line bg-leaf-soft p-3 font-bold text-ink">
            Kamareddy వారికి Shop Pickup మరియు Door Delivery సదుపాయం కలదు.
          </p>
        </div>
        <button type="button" onClick={close} className="mt-4 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-leaf text-sm font-extrabold text-paper">
          షాపింగ్ ప్రారంభిద్దాము
        </button>
      </div>
    </div>
  );
}

export function OffersModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEscape(onClose, open);
  if (!open) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-ink/70 p-3 sm:items-center" onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div role="dialog" aria-modal="true" aria-labelledby="offers-title" className="w-full max-w-md rounded-3xl border border-line bg-paper p-5 shadow-xl">
        <div className="mb-3 flex items-center justify-between gap-3 border-b border-line pb-3">
          <h2 id="offers-title" className="text-base font-extrabold text-leaf">స్లాబ్ డిస్కౌంట్ ఆఫర్లు</h2>
          <button type="button" aria-label="Close offers" onClick={onClose} className="inline-flex size-11 items-center justify-center rounded-full bg-cream">
            <X className="size-5" />
          </button>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {SLABS.map((s) => (
            <div key={s.label} className="rounded-xl border border-leaf/15 bg-leaf-soft p-3 text-sm font-extrabold text-leaf">
              <p>{s.label}</p>
              <p className="text-gold">{s.pct}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
