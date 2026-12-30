import { useEffect } from "react";
import { Link, useRouter } from "../lib/router";
import { useCart } from "../lib/cart";
import { Button } from "./ui";

export function CartDrawer() {
  const { detailed, isOpen, closeCart, setQty, remove, count } = useCart();
  const { path } = useRouter();

  useEffect(() => {
    closeCart();
  }, [path, closeCart]);

  return (
    <div className={`fixed inset-0 z-[80] ${isOpen ? "pointer-events-auto" : "pointer-events-none"}`} aria-hidden={!isOpen}>
      <div
        className={`absolute inset-0 bg-forest-deep/50 backdrop-blur-[3px] transition-opacity duration-500 ${
          isOpen ? "opacity-100" : "opacity-0"
        }`}
        onClick={closeCart}
      />
      <aside
        role="dialog"
        aria-label="Shopping cart"
        className={`drawer absolute right-0 top-0 flex h-full w-full max-w-[440px] flex-col bg-ivory ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-forest/10 px-6 py-5">
          <div>
            <p className="font-serif text-xl text-forest">Your Harvest</p>
            <p className="mt-1 text-[11px] uppercase tracking-[0.2em] text-earth">
              {count} item{count === 1 ? "" : "s"} in your box
            </p>
          </div>
          <button
            onClick={closeCart}
            aria-label="Close cart"
            className="grid h-10 w-10 place-items-center rounded-full border border-forest/15 text-forest transition-colors hover:bg-forest hover:text-cream"
          >
            <svg viewBox="0 0 24 24" fill="none" className="h-4 w-4" aria-hidden="true">
              <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6">
          {detailed.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center px-6 text-center">
              <svg viewBox="0 0 24 24" fill="none" className="h-12 w-12 text-sage" aria-hidden="true">
                <path
                  d="M4 7h16l-1.4 12.2a2 2 0 0 1-2 1.8H7.4a2 2 0 0 1-2-1.8L4 7ZM9 7a3 3 0 0 1 6 0"
                  stroke="currentColor"
                  strokeWidth="1.1"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <p className="mt-5 font-serif text-lg text-forest">Your box is empty</p>
              <p className="mt-2 max-w-[15rem] text-[13px] leading-relaxed text-charcoal/60">
                Fill it with something fresh from the garden.
              </p>
              <Button to="/shop" variant="primary" size="sm" className="mt-6" onClick={closeCart} arrow>
                Explore Produce
              </Button>
            </div>
          ) : (
            <ul className="divide-y divide-forest/10">
              {detailed.map(({ product, qty }) => (
                <li key={product.id} className="flex gap-4 py-5">
                  <Link to={`/shop/${product.slug}`} onClick={closeCart} className="shrink-0">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-24 w-20 rounded-lg object-cover"
                      loading="lazy"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex items-start justify-between gap-2">
                      <Link
                        to={`/shop/${product.slug}`}
                        onClick={closeCart}
                        className="font-serif text-[15px] leading-snug text-forest hover:text-earth"
                      >
                        {product.name}
                      </Link>
                      <button
                        onClick={() => remove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="text-charcoal/35 transition-colors hover:text-terra"
                      >
                        <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                          <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
                        </svg>
                      </button>
                    </div>
                    <p className="mt-1 text-[11.5px] text-earth">Price to be confirmed</p>
                    <div className="mt-auto flex items-center justify-between pt-3">
                      <div className="flex items-center rounded-full border border-forest/15">
                        <button
                          onClick={() => setQty(product.id, qty - 1)}
                          aria-label="Decrease quantity"
                          className="grid h-8 w-8 place-items-center text-forest/70 transition-colors hover:text-forest"
                        >
                          −
                        </button>
                        <span className="w-6 text-center text-[13px] text-forest">{qty}</span>
                        <button
                          onClick={() => setQty(product.id, qty + 1)}
                          aria-label="Increase quantity"
                          className="grid h-8 w-8 place-items-center text-forest/70 transition-colors hover:text-forest"
                        >
                          +
                        </button>
                      </div>
                      <span className="text-[11px] uppercase tracking-[0.16em] text-charcoal/45">Placeholder</span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {detailed.length > 0 && (
          <div className="border-t border-forest/10 bg-cream px-6 py-6">
            <div className="flex items-center justify-between text-[13px] text-charcoal/70">
              <span>Subtotal</span>
              <span className="font-serif text-lg text-forest">$XX.XX</span>
            </div>
            <p className="mt-2 text-[11.5px] leading-relaxed text-earth">
              Pricing placeholder — products are not yet priced. Delivery is calculated at checkout once confirmed by the
              business.
            </p>
            <Button to="/checkout" onClick={closeCart} variant="primary" size="lg" className="mt-5 w-full" arrow>
              Continue To Checkout
            </Button>
            <button
              onClick={closeCart}
              className="mt-3 w-full text-center text-[10.5px] uppercase tracking-[0.2em] text-charcoal/50 transition-colors hover:text-forest"
            >
              Keep Shopping
            </button>
            <p className="mt-4 text-center text-[10px] uppercase tracking-[0.16em] text-charcoal/35">
              Demonstration store · no payment collected
            </p>
          </div>
        )}
      </aside>
    </div>
  );
}

export function CartToast() {
  const { toast } = useCart();
  return (
    <div
      className={`pointer-events-none fixed bottom-6 left-1/2 z-[90] -translate-x-1/2 transition-all duration-500 ${
        toast ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
      }`}
      role="status"
      aria-live="polite"
    >
      <div className="flex items-center gap-3 rounded-full bg-forest px-6 py-3.5 text-[11.5px] uppercase tracking-[0.18em] text-cream shadow-2xl">
        <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4" aria-hidden="true">
          <path d="M3 8.5l3.2 3.2L13 5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {toast ?? ""}
      </div>
    </div>
  );
}
