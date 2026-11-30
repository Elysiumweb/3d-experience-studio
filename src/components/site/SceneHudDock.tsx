import { Expand, Orbit, Sparkles, X } from "lucide-react";
import { useSceneControl } from "@/three/SceneContext";

export function SceneHudDock() {
  const {
    inspectMode,
    toggleInspectMode,
    manualExplode,
    toggleManualExplode,
    chapterLabel,
  } = useSceneControl();

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-2.5">
      {inspectMode && (
        <div className="panel clip-blade-sm px-4 py-2 text-right">
          <p className="font-label text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-primary">
            Glissez pour faire pivoter le logo 3D
          </p>
        </div>
      )}
      <div className="panel clip-blade-sm flex items-center gap-1.5 px-2.5 py-2">
        <span className="hidden px-2.5 font-label text-[0.65rem] font-semibold uppercase tracking-[0.28em] text-muted-foreground sm:inline-block">
          {chapterLabel}
        </span>
        <span className="hidden h-4 w-px bg-border sm:inline-block" aria-hidden="true" />
        <button
          type="button"
          onClick={toggleManualExplode}
          aria-pressed={manualExplode}
          className={`clip-blade-sm inline-flex items-center gap-1.5 px-3 py-2 font-label text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition-colors ${
            manualExplode
              ? "bg-gold text-primary-foreground"
              : "text-foreground/85 hover:bg-primary/10 hover:text-primary"
          }`}
        >
          <Sparkles size={13} aria-hidden="true" />
          {manualExplode ? "Assembler" : "Éclater"}
        </button>
        <button
          type="button"
          onClick={toggleInspectMode}
          aria-pressed={inspectMode}
          className={`clip-blade-sm inline-flex items-center gap-1.5 px-3 py-2 font-label text-[0.68rem] font-semibold uppercase tracking-[0.2em] transition-colors ${
            inspectMode
              ? "bg-gold text-primary-foreground"
              : "text-foreground/85 hover:bg-primary/10 hover:text-primary"
          }`}
        >
          {inspectMode ? (
            <>
              <X size={13} aria-hidden="true" /> Quitter 3D
            </>
          ) : (
            <>
              <Orbit size={13} aria-hidden="true" /> Explorer 3D
            </>
          )}
        </button>
        {!inspectMode && (
          <span className="hidden pr-1 text-primary/60 sm:inline-flex" aria-hidden="true">
            <Expand size={12} />
          </span>
        )}
      </div>
    </div>
  );
}