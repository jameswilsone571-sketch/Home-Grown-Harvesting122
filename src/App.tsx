import { useEffect } from "react";
import { RouterProvider, useRouter } from "./lib/router";
import { CartProvider } from "./lib/cart";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { CartDrawer, CartToast } from "./components/CartDrawer";
import { Home } from "./pages/Home";
import { About } from "./pages/About";
import { Shop } from "./pages/Shop";
import { ProductDetails } from "./pages/ProductDetails";
import { Checkout } from "./pages/Checkout";
import { Growing } from "./pages/Growing";
import { Story } from "./pages/Story";
import { Blog, BlogPost } from "./pages/Blog";
import { FAQ } from "./pages/FAQ";
import { Contact } from "./pages/Contact";
import { Legal } from "./pages/Legal";
import { Button, Reveal } from "./components/ui";
import { BLOG_POSTS, PRODUCTS } from "./data/products";
import { Section, Container } from "./components/sections";

const META: Record<string, { title: string; description: string }> = {
  "/": {
    title: "Home Grown Harvesting — Fresh Seasonal Produce | East Gippsland",
    description:
      "Family-grown seasonal vegetables from East Gippsland. Hand-picked, sustainable no-dig growing, delivered fresh. Just. Tastes. Better.",
  },
  "/about": {
    title: "About Us — A Family Garden In East Gippsland | Home Grown Harvesting",
    description:
      "Family-owned produce growers in Bairnsdale, East Gippsland. No-dig growing, rainwater support and a no-chemical approach.",
  },
  "/shop": {
    title: "Shop Seasonal Produce Boxes | Home Grown Harvesting",
    description:
      "Browse seasonal vegetable boxes and fresh produce from our East Gippsland garden. Locally grown, hand-picked and delivered.",
  },
  "/whats-growing": {
    title: "What's Currently Growing | Home Grown Harvesting",
    description:
      "A seasonal snapshot of the garden — what's harvesting now, what's growing well and what's coming soon in East Gippsland.",
  },
  "/our-story": {
    title: "Our Growing Story — From A Dry Paddock | Home Grown Harvesting",
    description:
      "How a dry paddock in East Gippsland became a thriving family garden producing fresh seasonal vegetables.",
  },
  "/blog": {
    title: "From The Garden — Notes & Stories | Home Grown Harvesting",
    description: "Thoughts on seasonal growing, healthy soil and life in an East Gippsland market garden.",
  },
  "/faq": {
    title: "Frequently Asked Questions | Home Grown Harvesting",
    description:
      "How our produce is grown, how ordering works and how to contact Home Grown Harvesting in Bairnsdale, Victoria.",
  },
  "/contact": {
    title: "Contact Home Grown Harvesting | Bairnsdale, East Gippsland",
    description:
      "Get in touch about seasonal boxes, delivery and local markets. Email homegrown.harvest@outlook.com.au or call 0431 708 129.",
  },
  "/checkout": {
    title: "Checkout (Demonstration) | Home Grown Harvesting",
    description: "Simulated checkout — no payment is collected and no real orders are placed.",
  },
};

function NotFound() {
  return (
    <Section tone="ivory" className="py-32">
      <Container className="text-center">
        <Reveal>
          <p className="text-[10px] uppercase tracking-[0.3em] text-earth">404</p>
          <h1 className="mt-5 font-serif text-[clamp(2rem,5vw,3.4rem)] text-forest">
            This row of the garden is empty.
          </h1>
          <p className="mx-auto mt-4 max-w-md text-[14px] leading-relaxed text-charcoal/60">
            The page you were looking for isn't here. Let's get you back to something fresh.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Button to="/" variant="primary" size="md" arrow>
              Back Home
            </Button>
            <Button to="/shop" variant="outline" size="md">
              Shop Produce
            </Button>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

function Spacer() {
  const { path } = useRouter();
  if (path === "/") return null;
  return <div aria-hidden="true" className="h-[77px] lg:h-[113px]" />;
}

function Routes() {
  const { path } = useRouter();

  useEffect(() => {
    // Detail pages get their own title using the product / article name
    if (path.startsWith("/shop/")) {
      const product = PRODUCTS.find((p) => p.slug === path.replace("/shop/", ""));
      if (product) {
        document.title = `${product.name} — Seasonal Produce | Home Grown Harvesting`;
        document.querySelector('meta[name="description"]')?.setAttribute(
          "content",
          `${product.name} from Home Grown Harvesting — fresh seasonal produce grown and hand-picked in Bairnsdale, East Gippsland.`,
        );
        return;
      }
    }
    if (path.startsWith("/blog/")) {
      const post = BLOG_POSTS.find((b) => b.id === path.replace("/blog/", ""));
      if (post) {
        document.title = `${post.title} | From The Garden — Home Grown Harvesting`;
        document.querySelector('meta[name="description"]')?.setAttribute("content", post.excerpt);
        return;
      }
    }
    const key = Object.keys(META)
      .filter((k) => k !== "/")
      .find((k) => path.startsWith(k));
    const meta =
      META[path] ?? (key ? META[key] : undefined) ?? {
        title: "Home Grown Harvesting — Just. Tastes. Better.",
        description: "Family-grown seasonal produce from East Gippsland, Victoria.",
      };
    document.title = meta.title;
    const tag = document.querySelector('meta[name="description"]');
    if (tag) tag.setAttribute("content", meta.description);
  }, [path]);

  if (path === "/") return <Home />;
  if (path === "/about") return <About />;
  if (path === "/shop") return <Shop />;
  if (path.startsWith("/shop/")) return <ProductDetails />;
  if (path === "/checkout") return <Checkout />;
  if (path === "/whats-growing") return <Growing />;
  if (path === "/our-story") return <Story />;
  if (path === "/blog") return <Blog />;
  if (path.startsWith("/blog/")) return <BlogPost />;
  if (path === "/faq") return <FAQ />;
  if (path === "/contact") return <Contact />;
  if (path === "/privacy") return <Legal type="privacy" />;
  if (path === "/terms") return <Legal type="terms" />;
  return <NotFound />;
}

export default function App() {
  return (
    <RouterProvider>
      <CartProvider>
        <div className="flex min-h-screen flex-col bg-ivory">
          <Header />
          <main className="flex-1">
            <Spacer />
            <Routes />
          </main>
          <Footer />
          <CartDrawer />
          <CartToast />
        </div>
      </CartProvider>
    </RouterProvider>
  );
}
