import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";

interface SceneControlContextValue {
  inspectMode: boolean;
  setInspectMode: (v: boolean) => void;
  toggleInspectMode: () => void;
  manualExplode: boolean;
  toggleManualExplode: () => void;
  chapterLabel: string;
  setChapterLabel: (label: string) => void;
  pulseRef: React.MutableRefObject<number>;
  triggerPulse: () => void;
}

const SceneControlContext = createContext<SceneControlContextValue | null>(null);

export function SceneControlProvider({ children }: { children: ReactNode }) {
  const [inspectMode, setInspectMode] = useState(false);
  const [manualExplode, setManualExplode] = useState(false);
  const [chapterLabel, setChapterLabelState] = useState("01 · Sanctuaire");
  const pulseRef = useRef(0);
  const lastChapterRef = useRef("01 · Sanctuaire");

  const triggerPulse = useCallback(() => {
    pulseRef.current = 1;
  }, []);

  const toggleInspectMode = useCallback(() => {
    setInspectMode((prev) => !prev);
    pulseRef.current = 0.85;
  }, []);

  const toggleManualExplode = useCallback(() => {
    setManualExplode((prev) => !prev);
    pulseRef.current = 1;
  }, []);

  const setChapterLabel = useCallback((label: string) => {
    if (lastChapterRef.current !== label) {
      lastChapterRef.current = label;
      setChapterLabelState(label);
    }
  }, []);

  return (
    <SceneControlContext.Provider
      value={{
        inspectMode,
        setInspectMode,
        toggleInspectMode,
        manualExplode,
        toggleManualExplode,
        chapterLabel,
        setChapterLabel,
        pulseRef,
        triggerPulse,
      }}
    >
      {children}
    </SceneControlContext.Provider>
  );
}

export function useSceneControl(): SceneControlContextValue {
  const ctx = useContext(SceneControlContext);
  if (!ctx) {
    throw new Error("useSceneControl must be used inside SceneControlProvider");
  }
  return ctx;
}