import { Component, Suspense, lazy, useEffect, useState, type ReactNode } from "react";
import { useRouterState } from "@tanstack/react-router";
import { useSceneControl } from "@/three/SceneContext";

const EmblemScene = lazy(() => import("@/three/EmblemScene"));

class SceneErrorBoundary extends Component<
  { children: ReactNode },
  { failed: boolean }
> {
  constructor(props: { children: ReactNode }) {
    super(props);
    this.state = { failed: false };
  }

  static getDerivedStateFromError() {
    return { failed: true };
  }

  override render() {
    return this.state.failed ? null : this.props.children;
  }
}

function hasWebGL(): boolean {
  try {
    const c = document.createElement("canvas");
    return !!(c.getContext("webgl2") || c.getContext("webgl"));
  } catch {
    return false;
  }
}

export function SceneBackdrop() {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const { inspectMode } = useSceneControl();
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(hasWebGL());
  }, []);

  return (
    <div
      aria-hidden={!inspectMode}
      className={`fixed inset-0 bg-background transition-all duration-500 ${
        inspectMode ? "z-30" : "z-0 pointer-events-none"
      }`}
    >
      {enabled && (
        <SceneErrorBoundary>
          <Suspense fallback={null}>
            <EmblemScene pathname={pathname} />
          </Suspense>
        </SceneErrorBoundary>
      )}
      <div
        className={`veil pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          inspectMode ? "opacity-25" : "opacity-100"
        }`}
      />
    </div>
  );
}