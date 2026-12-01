import { createContext, useCallback, useContext, useRef, useState, type ReactNode } from "react";
import { MAX_FLIGHT_INDEX, SANCTUM_STATIONS, type SanctumStation } from "./sanctumFlight";

interface SceneControlContextValue {
  inspectMode: boolean;
  setInspectMode: (v: boolean) => void;
  toggleInspectMode: () => void;
  manualExplode: boolean;
  toggleManualExplode: () => void;
  targetProgressRef: React.MutableRefObject<number>;
  currentProgressRef: React.MutableRefObject<number>;
  activeStationIndex: number;
  activeStation: SanctumStation;
  syncActiveStation: (index: number) => void;
  flyToStation: (index: number) => void;
  stepStation: (delta: number) => void;
  pulseRef: React.MutableRefObject<number>;
  triggerPulse: () => void;
}

const SceneControlContext = createContext<SceneControlContextValue | null>(null);

export function SceneControlProvider({ children }: { children: ReactNode }) {
  const [inspectMode, setInspectMode] = useState(false);
  const [manualExplode, setManualExplode] = useState(false);
  const [activeStationIndex, setActiveStationIndex] = useState(0);
  const targetProgressRef = useRef(0);
  const currentProgressRef = useRef(0);
  const pulseRef = useRef(0);
  const lastStationRef = useRef(0);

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

  const syncActiveStation = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(MAX_FLIGHT_INDEX, Math.round(index)));
    if (lastStationRef.current !== clamped) {
      lastStationRef.current = clamped;
      setActiveStationIndex(clamped);
    }
  }, []);

  const flyToStation = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(MAX_FLIGHT_INDEX, index));
    targetProgressRef.current = clamped;
    setInspectMode(false);
    pulseRef.current = 0.7;
  }, []);

  const stepStation = useCallback((delta: number) => {
    const next = Math.max(0, Math.min(MAX_FLIGHT_INDEX, Math.round(targetProgressRef.current) + delta));
    targetProgressRef.current = next;
    setInspectMode(false);
    pulseRef.current = 0.6;
  }, []);

  const activeStation = SANCTUM_STATIONS[activeStationIndex] ?? SANCTUM_STATIONS[0]!;

  return (
    <SceneControlContext.Provider
      value={{
        inspectMode,
        setInspectMode,
        toggleInspectMode,
        manualExplode,
        toggleManualExplode,
        targetProgressRef,
        currentProgressRef,
        activeStationIndex,
        activeStation,
        syncActiveStation,
        flyToStation,
        stepStation,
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