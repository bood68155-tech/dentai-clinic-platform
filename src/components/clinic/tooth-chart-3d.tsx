"use client";

import { useEffect, useRef, useState } from "react";

import type { ToothScene, ViewName } from "@/components/clinic/tooth-scene";
import type { ToothCondition } from "@/db/schema";
import { TOOTH_CONDITIONS, TOOTH_CONDITION_ORDER } from "@/lib/dental";
import { cn } from "@/lib/utils";

const NAMES = ["", "Central incisor", "Lateral incisor", "Canine", "First premolar", "Second premolar", "First molar", "Second molar", "Third molar"];
const QUADRANTS = ["", "Upper right", "Upper left", "Lower left", "Lower right"];

function describe(tooth: string) {
  return { quadrant: QUADRANTS[Number(tooth[0])], name: NAMES[Number(tooth[1])] };
}

function webglAvailable(): boolean {
  try {
    const canvas = document.createElement("canvas");
    return Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/**
 * Cinematic 3D view of the patient's teeth. Click a tooth to select it; the
 * selection is shared with the finding form below the chart.
 */
export function ToothChart3D({
  conditionsByTooth,
  selected,
  onSelect,
  onUnsupported,
}: {
  conditionsByTooth: Record<string, ToothCondition[]>;
  selected: string | null;
  onSelect: (tooth: string | null) => void;
  onUnsupported: () => void;
}) {
  const stageRef = useRef<HTMLDivElement>(null);
  const labelsRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<ToothScene | null>(null);
  const onSelectRef = useRef(onSelect);
  const [ready, setReady] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [labels, setLabels] = useState(false);
  const [view, setView] = useState<ViewName>("overview");
  const viewRef = useRef<ViewName>("overview");
  const hadSelection = useRef(false);

  useEffect(() => {
    onSelectRef.current = onSelect;
  }, [onSelect]);

  useEffect(() => {
    const stage = stageRef.current;
    const layer = labelsRef.current;
    if (!stage || !layer) return;
    if (!webglAvailable()) {
      onUnsupported();
      return;
    }
    let cancelled = false;
    let scene: ToothScene | null = null;
    // three.js is only downloaded when the chart is opened.
    import("@/components/clinic/tooth-scene").then(({ createToothScene }) => {
      if (cancelled) return;
      try {
        scene = createToothScene(stage, layer, {
          onSelect: (tooth) => onSelectRef.current(tooth),
          onHover: setHovered,
        });
      } catch {
        onUnsupported();
        return;
      }
      sceneRef.current = scene;
      setReady(true);
    });
    return () => {
      cancelled = true;
      scene?.dispose();
      sceneRef.current = null;
    };
  }, [onUnsupported]);

  useEffect(() => {
    sceneRef.current?.setConditions(conditionsByTooth);
  }, [conditionsByTooth, ready]);

  useEffect(() => {
    if (!ready) return;
    sceneRef.current?.select(selected);
    // Closing a tooth returns to the last arch view.
    if (!selected && hadSelection.current) sceneRef.current?.setView(viewRef.current);
    hadSelection.current = Boolean(selected);
  }, [selected, ready]);

  useEffect(() => {
    sceneRef.current?.setLabels(labels);
  }, [labels, ready]);

  const focus = selected ?? hovered;
  const focusConditions = focus ? (conditionsByTooth[focus] ?? []) : [];
  const counts = TOOTH_CONDITION_ORDER.map((condition) => ({
    condition,
    count: Object.values(conditionsByTooth).filter((list) => list.includes(condition)).length,
  })).filter((item) => item.count > 0);

  return (
    <div className="tooth3d relative overflow-hidden rounded-2xl border border-[#1f3a30] bg-[#050c09] text-[#efe7d6] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.6)]">
      <div ref={stageRef} className="h-[30rem] w-full sm:h-[36rem]" />
      <div ref={labelsRef} className="pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Cinematic letterbox + vignette */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 shadow-[inset_0_0_160px_40px_rgba(0,0,0,0.75)]" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-black/70 to-transparent" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 to-transparent" />

      {!ready ? (
        <div className="absolute inset-0 grid place-items-center">
          <p className="animate-pulse text-[10px] font-semibold uppercase tracking-[0.3em] text-[#c59057]">Preparing 3D chart…</p>
        </div>
      ) : null}

      {/* Title */}
      <div className="pointer-events-none absolute left-5 top-4">
        <p className="text-[9px] font-semibold uppercase tracking-[0.32em] text-[#c59057]">NUV · Odontogram</p>
        <p className="mt-1 font-display text-[1.35rem] leading-none tracking-[-0.03em]">3D dental chart</p>
        <p className="mt-2 hidden text-[9.5px] uppercase tracking-[0.18em] text-white/35 sm:block">
          Drag to rotate · Scroll to zoom · Click a tooth
        </p>
      </div>

      {/* Tooth card */}
      <div
        className={cn(
          "absolute inset-x-3 top-[4.5rem] rounded-xl border border-white/10 bg-black/30 p-3 backdrop-blur-md transition-all duration-300 sm:inset-x-auto sm:right-4 sm:top-4 sm:w-[15.5rem] sm:bg-white/[0.06] sm:p-3.5",
          focus ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-2 opacity-0",
        )}
        aria-live="polite"
      >
        {focus ? (
          <>
            <div className="flex items-baseline justify-between gap-2">
              <p className="font-display text-[1.6rem] leading-none tabular-nums sm:text-[2rem]">{focus}</p>
              <p className="text-[9px] uppercase tracking-[0.2em] text-white/50">{selected ? "Selected" : "Hover"}</p>
            </div>
            <p className="mt-1 text-[12px] text-white/85">{describe(focus).name}</p>
            <p className="text-[10.5px] text-white/50">{describe(focus).quadrant} · FDI</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {focusConditions.length === 0 ? (
                <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-2.5 py-0.5 text-[10px] text-emerald-200">
                  Healthy · no findings
                </span>
              ) : (
                [...new Set(focusConditions)].map((condition) => (
                  <span
                    key={condition}
                    className="flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[10px]"
                    style={{
                      borderColor: `${TOOTH_CONDITIONS[condition].fill}aa`,
                      backgroundColor: `${TOOTH_CONDITIONS[condition].fill}33`,
                    }}
                  >
                    <span className="size-1.5 rounded-full" style={{ backgroundColor: TOOTH_CONDITIONS[condition].fill }} />
                    {TOOTH_CONDITIONS[condition].label}
                  </span>
                ))
              )}
            </div>
            {selected ? <p className="mt-3 text-[10px] text-white/45">Record a finding in the form below.</p> : null}
          </>
        ) : null}
      </div>

      {/* Summary of findings */}
      {counts.length > 0 ? (
        <ul className="pointer-events-none absolute bottom-16 left-5 hidden flex-col gap-1 sm:flex">
          {counts.map(({ condition, count }) => (
            <li key={condition} className="flex items-center gap-2 text-[10.5px] text-white/70">
              <span className="size-2 rounded-full shadow-[0_0_8px_currentColor]" style={{ backgroundColor: TOOTH_CONDITIONS[condition].fill, color: TOOTH_CONDITIONS[condition].fill }} />
              {TOOTH_CONDITIONS[condition].label}
              <span className="tabular-nums text-white/40">{count}</span>
            </li>
          ))}
        </ul>
      ) : null}

      {/* Controls */}
      <div className="absolute inset-x-0 bottom-4 flex flex-wrap items-center justify-center gap-1.5 px-4">
        {(
          [
            ["overview", "Overview"],
            ["upper", "Upper arch"],
            ["lower", "Lower arch"],
          ] as [ViewName, string][]
        ).map(([name, label]) => (
          <button
            key={name}
            type="button"
            onClick={() => {
              setView(name);
              viewRef.current = name;
              hadSelection.current = false;
              onSelect(null);
              sceneRef.current?.setView(name);
            }}
            className={cn(
              "rounded-full border px-3 py-1.5 text-[10.5px] font-medium backdrop-blur-md transition-colors",
              view === name && !selected
                ? "border-[#c59057] bg-[#c59057] text-[#050c09]"
                : "border-white/15 bg-white/5 text-white/80 hover:border-white/40",
            )}
          >
            {label}
          </button>
        ))}
        <span className="mx-1 h-4 w-px bg-white/15" aria-hidden="true" />
        <button
          type="button"
          onClick={() => setLabels((value) => !value)}
          aria-pressed={labels}
          className={cn(
            "rounded-full border px-3 py-1.5 text-[10.5px] font-medium backdrop-blur-md transition-colors",
            labels ? "border-white/60 bg-white/15 text-white" : "border-white/15 bg-white/5 text-white/80 hover:border-white/40",
          )}
        >
          Tooth numbers
        </button>
      </div>
    </div>
  );
}
