import { useEffect, useRef, type RefObject } from "react";

type Timeline = { wait: (ms: number) => Promise<void>; frame: (callback: FrameRequestCallback) => void };
/** Local, cancellable timelines never change server-rendered illustration text. */
export function useIllustration<T extends HTMLElement>(run: (root: T, timeline: Timeline) => Promise<void>, finish: (root: T) => void): RefObject<T | null> {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let stop = () => {};
    const start = () => {
      stop();
      if (motion.matches) { finish(root); return; }
      let active = true;
      const timers = new Map<ReturnType<typeof setTimeout>, () => void>();
      const frames = new Set<number>();
      const timeline: Timeline = {
        wait: ms => new Promise<void>((resolve, reject) => {
          const id = setTimeout(() => { timers.delete(id); if (active) resolve(); else reject(); }, ms);
          timers.set(id, reject);
        }),
        frame: callback => { if (!active) return; const id = requestAnimationFrame(time => { frames.delete(id); if (active) callback(time); }); frames.add(id); },
      };
      stop = () => { active = false; timers.forEach((reject, id) => { clearTimeout(id); reject(); }); timers.clear(); frames.forEach(cancelAnimationFrame); frames.clear(); };
      void (async () => { try { while (active) await run(root, timeline); } catch { /* Timeline cancelled on unmount or motion preference change. */ } })();
    };
    start(); motion.addEventListener("change", start);
    return () => { stop(); motion.removeEventListener("change", start); };
  }, [run, finish]);
  return ref;
}
