import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Page not found</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Go home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error: rawError, reset }: { error: unknown; reset: () => void }) {
  const error = rawError instanceof Error ? rawError : new Error(String(rawError));
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          This page didn't load
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Something went wrong on our end. You can try refreshing or head back home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Try again
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Go home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Home of Glory Orphanage (HOGA) — A Home of Hope, Love and a Brighter Future" },
      {
        name: "description",
        content:
          "Home of Glory Orphanage (HOGA) is a registered CBO in East Reru, West Seme, Kisumu County, caring for 150 orphaned and vulnerable children and empowering 100 youths.",
      },
      { name: "author", content: "Home of Glory Alone Community Based Organization" },
      { property: "og:title", content: "Home of Glory Orphanage (HOGA) — A Home of Hope, Love and a Brighter Future" },
      {
        property: "og:description",
        content:
          "Rescuing, protecting and caring for orphaned and vulnerable children in Kisumu County, Kenya.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Home of Glory Orphanage (HOGA) — A Home of Hope, Love and a Brighter Future" },
      { name: "twitter:description", content: "A home of hope, love and a brighter future for orphaned and vulnerable children and youths." },
      { property: "og:image", content: "https://hoga.tribaltechnexus.co.ke/images/og-preview.jpg" },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { name: "twitter:image", content: "https://hoga.tribaltechnexus.co.ke/images/og-preview.jpg" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400&family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400&family=JetBrains+Mono:wght@400;500&display=swap",
      },
      { rel: "stylesheet", href: appCss },
      { rel: "icon", href: "/images/logo-icon.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  // premium-animations-2026-12-29: IntersectionObserver scroll reveal (no-op for reduced motion / no IO, content stays visible)
  useEffect(() => {
    try {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
      document.documentElement.classList.add("anim-ready");
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry, i) => {
            if (!entry.isIntersecting) return;
            const el = entry.target as HTMLElement;
            const delay = Math.min(i, 5) * 70;
            el.style.setProperty("--d", `${delay}ms`);
            el.classList.add("in");
            io.unobserve(el);
            window.setTimeout(() => {
              el.classList.remove("reveal", "in");
              el.style.removeProperty("--d");
            }, 1150 + delay);
          });
        },
        { threshold: 0.08, rootMargin: "0px 0px -6% 0px" },
      );
      const scan = () => {
        document
          .querySelectorAll<HTMLElement>("main section:not(:first-of-type) h2, main section:not(:first-of-type) blockquote, main article, main div.group")
          .forEach((el) => {
            if (el.dataset.premiumSeen) return;
            if (el.closest('[class*="animate-marquee"]')) return;
            el.dataset.premiumSeen = "1";
            if (el.tagName === "DIV") el.classList.add("premium-card");
            el.classList.add("reveal");
            io.observe(el);
          });
      };
      scan();
      const mo = new MutationObserver(scan);
      mo.observe(document.body, { childList: true, subtree: true });
      // Safety net: content must never stay hidden if the observer misses
      // an element (fast scroll, headless, route change). Reveal anything
      // in or near the viewport on a short interval.
      const fallback = window.setInterval(() => {
        document.querySelectorAll<HTMLElement>(".reveal:not(.in)").forEach((el) => {
          const r = el.getBoundingClientRect();
          if (r.top < window.innerHeight * 1.15 && r.bottom > -80) el.classList.add("in");
        });
      }, 500);
      return () => { mo.disconnect(); io.disconnect(); window.clearInterval(fallback); };
    } catch {
      document.documentElement.classList.remove("anim-ready");
      document.querySelectorAll(".reveal").forEach((el) => el.classList.remove("reveal"));
    }
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      {/* Required: nested routes render here. Removing <Outlet /> breaks all child routes. */}
      <Outlet />
    </QueryClientProvider>
  );
}
