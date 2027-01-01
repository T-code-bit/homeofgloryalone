import {
  Outlet,
  Link,
  createRootRoute,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";
import Layout from "@/components/site/Layout";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <Layout>
      <section className="container-page py-24 md:py-32 text-center">
        <p className="eyebrow mb-4">Page not found</p>
        <h1 className="font-display text-6xl md:text-8xl">404</h1>
        <p className="mt-5 mx-auto max-w-md text-lg text-muted-foreground">
          The page you are looking for does not exist or has been moved.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="inline-flex min-h-[52px] items-center rounded-full bg-ink px-7 py-3.5 font-semibold text-paper transition hover:bg-royal">Go home</Link>
          <Link to="/support" className="inline-flex min-h-[52px] items-center rounded-full border-2 border-hairline px-7 py-3.5 font-semibold transition hover:border-royal">Support a Child</Link>
        </div>
      </section>
    </Layout>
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

export const Route = createRootRoute({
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
        href: "https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;600;700;800&family=Cormorant+Garamond:ital,wght@0,500;0,600;1,500&family=JetBrains+Mono:wght@400;500&display=swap",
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
  return <Outlet />;
}
