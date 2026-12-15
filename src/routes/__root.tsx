import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
  type ErrorComponentProps,
} from "@tanstack/react-router";
import { useEffect, useRef, type ReactNode } from "react";
import { Toaster } from "sonner";

import appCss from "../styles.css?url";
import { reportLovableError } from "../lib/lovable-error-reporting";
import { SceneControlProvider, useSceneControl } from "@/three/SceneContext";
import { SceneBackdrop } from "@/components/site/SceneBackdrop";
import { Navbar } from "@/components/site/Navbar";
import { SceneHudDock } from "@/components/site/SceneHudDock";
import { SanctumRail } from "@/components/site/SanctumRail";
import { SanctumOverlay } from "@/components/site/SanctumOverlay";
import { MAX_FLIGHT_INDEX } from "@/three/sanctumFlight";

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

function ErrorComponent({ error, reset }: ErrorComponentProps) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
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
      { title: "ELYSIUM — Équipe Esport Française · Not given. Earned." },
      {
        name: "description",
        content:
          "Équipe esport française engagée sur EVA et Rocket League. Découvrez l'univers 3D Elysium, nos rosters, résultats et la boutique officielle 2026.",
      },
      { name: "author", content: "Elysium Esport" },
      { property: "og:title", content: "ELYSIUM — Équipe Esport Française" },
      {
        property: "og:description",
        content: "Not given. Earned. Équipe esport française EVA & Rocket League.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [
      { rel: "preconnect", href: "https://fonts.googleapis.com" },
      { rel: "preconnect", href: "https://fonts.gstatic.com", crossOrigin: "anonymous" },
      {
        rel: "stylesheet",
        href: "https://fonts.googleapis.com/css2?family=Chakra+Petch:wght@500;600;700&family=Orbitron:wght@600;700;800;900&family=Rajdhani:wght@400;500;600;700&display=swap",
      },
      {
        rel: "stylesheet",
        href: appCss,
      },
      { rel: "icon", href: "/brand/logo-icon-gold.png", type: "image/png" },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="fr" className="dark">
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

function AppChrome() {
  const { inspectMode, targetProgressRef, stepStation } = useSceneControl();
  const touchStartY = useRef<number | null>(null);

  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (inspectMode) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.closest("[data-spatial-scroll]") || target.tagName === "TEXTAREA" || target.tagName === "SELECT")) return;
      e.preventDefault();
      const delta = Math.max(-0.45, Math.min(0.45, e.deltaY * 0.0014));
      targetProgressRef.current = Math.max(
        0,
        Math.min(MAX_FLIGHT_INDEX, targetProgressRef.current + delta)
      );
    };

    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.key === "ArrowDown" || e.key === "PageDown") {
        e.preventDefault();
        stepStation(1);
      } else if (e.key === "ArrowUp" || e.key === "PageUp") {
        e.preventDefault();
        stepStation(-1);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (inspectMode) return;
      touchStartY.current = e.touches[0]?.clientY ?? null;
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (inspectMode || touchStartY.current === null) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartY.current;
      const dy = touchStartY.current - endY;
      touchStartY.current = null;
      if (Math.abs(dy) > 36) stepStation(dy > 0 ? 1 : -1);
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("touchstart", onTouchStart, { passive: true });
    window.addEventListener("touchend", onTouchEnd, { passive: true });
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("touchstart", onTouchStart);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [inspectMode, stepStation, targetProgressRef]);

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-background text-foreground">
      <SceneBackdrop />
      <Navbar />
      <main className="sr-only">
        <Outlet />
      </main>
      <SanctumOverlay />
      <SanctumRail />
      <SceneHudDock />
      <Toaster theme="dark" position="bottom-left" />
    </div>
  );
}

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <SceneControlProvider>
        <AppChrome />
      </SceneControlProvider>
    </QueryClientProvider>
  );
}
