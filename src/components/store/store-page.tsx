import { CircleCheck, Info, MapPin, Percent, Search, ShoppingBasket, Tag } from "lucide-react";
import { useEffect, useState } from "react";
import { BasketPanel } from "@/components/store/basket-panel";
import { NityaCalculator } from "@/components/store/calculator";
import { Catalog } from "@/components/store/catalog";
import { NoticeModal, OffersModal } from "@/components/store/modals";
import { FamilyPlanner } from "@/components/store/planner";
import { WHATSAPP_PHONE, inr, nextSlab, payable } from "@/lib/commerce";
import { openBasket, useShop } from "@/lib/cart-store";

export function StorePage() {
  const [query, setQuery] = useState("");
  const [catId, setCatId] = useState("ALL");
  const [brand, setBrand] = useState("ALL");
  const [notice, setNotice] = useState(false);
  const [offers, setOffers] = useState(false);
  const [plannerOpen, setPlannerOpen] = useState(false);
  const [calcOpen, setCalcOpen] = useState(false);
  const basketOpen = useShop((s) => s.basketOpen);
  const setBasketOpen = useShop((s) => s.setBasketOpen);

  useEffect(() => {
    const done = useShop.persist.onFinishHydration(() => {
      if (!useShop.getState().noticeSeen) setNotice(true);
    });
    void useShop.persist.rehydrate();
    return () => {
      done();
    };
  }, []);

  function pickCat(id: string) {
    setCatId(id);
    setBrand("ALL");
  }

  function openPlanner() {
    setPlannerOpen(true);
    document.getElementById("planner")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function openCalc() {
    setCalcOpen(true);
    document.getElementById("calculator")?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <div className="min-h-dvh pb-24 lg:pb-8">
      <div className="sticky top-0 z-40 shadow-md">
        <header className="bg-leaf text-paper">
          <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-2 sm:px-5">
            <a href="#products" className="flex min-w-0 items-center gap-2">
              <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gold text-sm font-extrabold text-ink">VN</span>
              <span className="truncate text-lg font-extrabold tracking-tight text-gold sm:text-2xl">VAAAV NATURALS</span>
            </a>
            <div className="flex items-center gap-1.5">
              <button type="button" onClick={() => setOffers(true)} className="inline-flex min-h-11 items-center gap-1 rounded-full bg-paper/10 px-3 text-xs font-bold text-gold">
                <Tag className="size-4" /> <span className="hidden sm:inline">Offers</span>
              </button>
              <button type="button" onClick={() => setNotice(true)} className="inline-flex min-h-11 items-center gap-1 rounded-full bg-paper/10 px-3 text-xs font-bold">
                <Info className="size-4" /> <span className="hidden sm:inline">Notice</span>
              </button>
              <CartButton />
            </div>
          </div>
          <div className="border-t border-paper/10 bg-cream px-3 py-2 text-ink sm:px-5">
            <div className="mx-auto flex max-w-7xl flex-col gap-2">
              <div className="flex items-center overflow-hidden rounded-full border border-line bg-paper">
                <Search className="ml-3 size-4 shrink-0 text-leaf" />
                <input
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search organic groceries (ఉత్పత్తి లేదా బ్రాండ్)"
                  className="min-h-11 w-full bg-transparent px-3 text-base text-ink outline-none"
                />
              </div>
              <div className="flex gap-3 overflow-x-auto text-xs font-extrabold text-leaf">
                <a href="#products" className="shrink-0 py-1">Home</a>
                <button type="button" onClick={openPlanner} className="shrink-0 py-1">Monthly Planner</button>
                <a href="#nitya" className="shrink-0 py-1">నిత్యావసరాలు</a>
                <button type="button" onClick={openCalc} className="shrink-0 py-1">Calculator</button>
                <a href="#shelves" className="shrink-0 py-1">సరుకులు</a>
                <a href="#brands" className="shrink-0 py-1">Brands</a>
              </div>
              <p className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-semibold text-muted">
                <span className="inline-flex items-center gap-1"><MapPin className="size-3.5 text-leaf" /> Kamareddy & Hyderabad (Musheerabad Hub)</span>
                <span>Pre-Paid · Porter daily 6:00 PM</span>
              </p>
            </div>
          </div>
        </header>
        <DiscountBar />
      </div>

      <main className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-3 py-4 sm:px-5 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-8 xl:col-span-8">
          <section className="rounded-3xl border border-line bg-paper p-4 sm:p-6">
            <p className="text-xs font-extrabold tracking-wide text-gold">100% Organic & Natural · భాగ్యనగర్, హైదరాబాద్ & కామారెడ్డి</p>
            <h1 className="mt-1 text-2xl font-extrabold leading-tight text-leaf sm:text-3xl">
              Nourish Your Family with Nature's Best
            </h1>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-muted">
              Pure grains, cold-pressed oils, and traditional desi cow ghee. కుటుంబ ప్లాన్ చేసి, స్లాబ్ డిస్కౌంట్‌తో వాట్సాప్‌లో ఆర్డర్ చేయండి.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="#products" className="inline-flex min-h-11 items-center rounded-full bg-gold px-5 text-sm font-extrabold text-ink">Shop All Products</a>
              <button type="button" onClick={openPlanner} className="inline-flex min-h-11 items-center rounded-full border-2 border-leaf bg-paper px-5 text-sm font-extrabold text-leaf">
                Explore Monthly Plans
              </button>
            </div>
          </section>

          <FamilyPlanner open={plannerOpen} onToggle={() => setPlannerOpen((v) => !v)} />
          <NityaCalculator open={calcOpen} onToggle={() => setCalcOpen((v) => !v)} />
          <Catalog
            query={query}
            catId={catId}
            brand={brand}
            onCat={pickCat}
            onBrand={(b) => setBrand(b)}
            onReset={() => {
              setQuery("");
              setCatId("ALL");
              setBrand("ALL");
            }}
          />
        </div>

        <aside id="basket" className="scroll-mt-36 hidden lg:col-span-4 lg:block">
          <div className="sticky top-52 flex max-h-[70vh] flex-col overflow-hidden rounded-3xl border border-line shadow-xl">
            <BasketPanel />
          </div>
        </aside>
      </main>

      <footer className="mt-6 bg-leaf py-8 text-paper">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-4 px-4 sm:flex-row sm:items-center sm:px-6">
          <div>
            <p className="text-base font-extrabold text-gold">VAAAV NATURALS (NFPCL)</p>
            <p className="mt-1 text-sm text-gold-soft">5-3-221, Vidyanagar, Kamareddy & Musheerabad Hub (Hyderabad), Telangana</p>
          </div>
          <a
            href={`https://api.whatsapp.com/send?phone=${WHATSAPP_PHONE}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center rounded-full bg-gold px-4 text-sm font-extrabold text-ink"
          >
            +91 888 5445 486
          </a>
        </div>
      </footer>

      <MobileCartBar />

      {basketOpen ? (
        <div className="fixed inset-0 z-50 flex items-end bg-ink/70 lg:hidden" onClick={(e) => e.target === e.currentTarget && setBasketOpen(false)}>
          <div className="flex h-[92dvh] w-full flex-col overflow-hidden rounded-t-3xl">
            <BasketPanel onClose={() => setBasketOpen(false)} />
          </div>
        </div>
      ) : null}

      <NoticeModal open={notice} onClose={() => setNotice(false)} />
      <OffersModal open={offers} onClose={() => setOffers(false)} />
    </div>
  );
}

function CartButton() {
  const items = useShop((s) => Object.values(s.cart).reduce((n, q) => n + (Number(q) || 0), 0));
  return (
    <button type="button" onClick={openBasket} className="relative inline-flex min-h-11 items-center gap-1.5 rounded-full bg-leaf-soft px-3 text-sm font-extrabold text-leaf">
      <ShoppingBasket className="size-4" />
      <span className="hidden sm:inline">Cart</span>
      <span className="rounded-full bg-gold px-1.5 text-xs font-extrabold tabular-nums text-ink">{items}</span>
    </button>
  );
}

function DiscountBar() {
  const cart = useShop((s) => s.cart);
  const mode = useShop((s) => s.mode);
  const km = useShop((s) => s.km);
  const bill = payable(cart, mode, parseFloat(km) || 0);
  const next = nextSlab(bill.sub);
  const width = Math.min((bill.sub / 10001) * 100, 100);
  return (
    <div className="border-b border-gold/30 bg-gold-soft px-3 py-2 sm:px-5">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 text-xs font-extrabold text-ink sm:text-sm">
        <p className="inline-flex items-center gap-1">
          {next ? <Percent className="size-4 text-gold" /> : <CircleCheck className="size-4 text-leaf" />}
          {next
            ? <>మరో <span className="tabular-nums">₹{Math.ceil(next.need)}</span> జోడిస్తే <span>{next.pct}</span> స్లాబ్ డిస్కౌంట్</>
            : "అభినందనలు! మీ ఆర్డర్‌పై 10% స్లాబ్ డిస్కౌంట్ వర్తించింది"}
        </p>
        <div className="flex items-center gap-2">
          {bill.discount > 0 ? <span className="rounded-full bg-leaf px-2 py-0.5 text-xs text-paper">Saved ₹{inr(bill.discount, 0)}</span> : null}
          <span className="rounded-full bg-leaf px-2 py-0.5 text-xs text-gold-soft">Active Discount: {bill.rate}%</span>
        </div>
      </div>
      <div className="mx-auto mt-1 h-1.5 max-w-7xl overflow-hidden rounded-full bg-line">
        <div className="h-full bg-leaf" style={{ width: `${width}%` }} />
      </div>
    </div>
  );
}

function MobileCartBar() {
  const cart = useShop((s) => s.cart);
  const mode = useShop((s) => s.mode);
  const km = useShop((s) => s.km);
  const bill = payable(cart, mode, parseFloat(km) || 0);
  return (
    <div className="fixed inset-x-0 bottom-0 z-30 border-t border-line bg-paper p-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] shadow-lg lg:hidden">
      <div className="mx-auto flex max-w-lg items-center gap-3">
        <div className="min-w-0 flex-1">
          <p className="text-xs text-muted">Your Basket</p>
          <p className="truncate text-sm font-extrabold tabular-nums text-ink">{bill.items} items · ₹{inr(bill.total, 0)}</p>
        </div>
        <button type="button" onClick={openBasket} className="inline-flex min-h-11 items-center rounded-full bg-leaf px-5 text-sm font-extrabold text-paper">
          Open Basket
        </button>
      </div>
    </div>
  );
}
