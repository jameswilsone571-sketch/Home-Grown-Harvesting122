import { Link } from "../lib/router";
import { useCart } from "../lib/cart";
import type { Product } from "../data/products";

export function ProductCard({ product }: { product: Product }) {
  const { add } = useCart();

  return (
    <article className="group flex h-full flex-col">
      <div className="relative overflow-hidden rounded-2xl bg-cream img-zoom">
        <Link to={`/shop/${product.slug}`} ariaLabel={`View ${product.name}`}>
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-forest/55 via-transparent to-transparent opacity-70 transition-opacity duration-500 group-hover:opacity-90" />
          </div>
        </Link>

        <div className="absolute left-4 top-4 flex flex-col gap-2">
          <span className="rounded-full bg-cream/95 px-3 py-1 text-[9.5px] font-medium uppercase tracking-[0.18em] text-forest backdrop-blur">
            {product.badge}
          </span>
        </div>

        <span className="absolute right-4 top-4 rounded-full bg-forest/85 px-3 py-1 text-[9.5px] font-medium uppercase tracking-[0.14em] text-cream backdrop-blur">
          {product.availability}
        </span>

        <div className="absolute inset-x-3 bottom-3 translate-y-2 opacity-0 transition-all duration-500 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            onClick={() => add(product.id)}
            className="w-full rounded-full bg-cream/95 py-3 text-[10px] font-medium uppercase tracking-[0.2em] text-forest backdrop-blur transition-colors hover:bg-forest hover:text-cream"
          >
            Order Now
          </button>
        </div>
      </div>

      <div className="flex flex-1 flex-col pt-5">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="font-serif text-[19px] leading-snug text-forest">
            <Link to={`/shop/${product.slug}`} className="link-underline">
              {product.name}
            </Link>
          </h3>
          <span className="shrink-0 font-serif text-[15px] text-earth">$XX.XX</span>
        </div>
        <p className="mt-2 text-[13px] leading-relaxed text-charcoal/65">{product.description}</p>
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-[10px] uppercase tracking-[0.16em] text-sage">
          <span className="flex items-center gap-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-sage" />
            {product.season}
          </span>
          <span className="text-charcoal/35">{product.category}</span>
        </div>
        <div className="mt-5 flex items-center gap-3 border-t border-forest/10 pt-4">
          <Link
            to={`/shop/${product.slug}`}
            className="text-[10px] font-medium uppercase tracking-[0.2em] text-forest transition-colors hover:text-earth"
          >
            View Details
          </Link>
          <span className="h-3 w-px bg-forest/15" />
          <button
            onClick={() => add(product.id)}
            className="text-[10px] font-medium uppercase tracking-[0.2em] text-forest/60 transition-colors hover:text-terra"
          >
            Order Now
          </button>
        </div>
      </div>
    </article>
  );
}
