"use client";

import { useEffect, useRef, useState } from "react";

const TRAIL_COLORS = ["#F5C6CE", "#F9E79F", "#BFD4C3"] as const;
const TRAIL_POOL_SIZE = 7;

type CursorMode = "default" | "interactive" | "card";

export function WhimsicalCursor() {
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [mode, setMode] = useState<CursorMode>("default");
  const [pressed, setPressed] = useState(false);

  const cursorRef = useRef<HTMLDivElement | null>(null);
  const trailRefs = useRef<(HTMLDivElement | null)[]>([]);
  const posRef = useRef({ x: -100, y: -100, targetX: -100, targetY: -100 });
  const lastSparkRef = useRef({ x: -100, y: -100, index: 0 });
  const visibleRef = useRef(false);
  const modeRef = useRef<CursorMode>("default");

  useEffect(() => {
    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

    const evaluateCapability = () => {
      const canActivate = finePointerQuery.matches && !reducedMotionQuery.matches;
      setEnabled(canActivate);
      if (!canActivate) {
        document.documentElement.classList.remove("whimsical-cursor-active");
      }
    };

    evaluateCapability();
    finePointerQuery.addEventListener("change", evaluateCapability);
    reducedMotionQuery.addEventListener("change", evaluateCapability);

    return () => {
      finePointerQuery.removeEventListener("change", evaluateCapability);
      reducedMotionQuery.removeEventListener("change", evaluateCapability);
      document.documentElement.classList.remove("whimsical-cursor-active");
    };
  }, []);

  useEffect(() => {
    if (!enabled) return;

    let rafId = 0;

    const spawnSparkle = (x: number, y: number) => {
      const idx = lastSparkRef.current.index % TRAIL_POOL_SIZE;
      lastSparkRef.current.index += 1;
      const el = trailRefs.current[idx];
      if (!el) return;

      const offsetX = (Math.random() - 0.5) * 14;
      const offsetY = (Math.random() - 0.5) * 14;
      const startRot = Math.round((Math.random() - 0.5) * 40);

      el.style.transition = "none";
      el.style.opacity = "0.95";
      el.style.transform = `translate3d(${x + offsetX}px, ${y + offsetY}px, 0) scale(1) rotate(${startRot}deg)`;

      // Force style commit before transition
      void el.offsetWidth;

      el.style.transition = "transform 480ms ease-out, opacity 480ms ease-out";
      el.style.opacity = "0";
      el.style.transform = `translate3d(${x + offsetX}px, ${y + offsetY + 8}px, 0) scale(0.25) rotate(${startRot + 45}deg)`;
    };

    const detectCursorMode = (target: EventTarget | null): CursorMode => {
      if (!(target instanceof Element)) return "default";
      if (target.closest('a, button, [role="button"], summary, input, textarea, select, label')) {
        return "interactive";
      }
      if (target.closest('[data-cursor="card"]')) {
        return "card";
      }
      return "default";
    };

    const handlePointerMove = (e: PointerEvent) => {
      if (e.pointerType === "touch") {
        document.documentElement.classList.remove("whimsical-cursor-active");
        if (visibleRef.current) {
          visibleRef.current = false;
          setVisible(false);
        }
        return;
      }

      document.documentElement.classList.add("whimsical-cursor-active");

      const { clientX, clientY } = e;
      if (!visibleRef.current) {
        posRef.current.x = clientX;
        posRef.current.y = clientY;
        lastSparkRef.current.x = clientX;
        lastSparkRef.current.y = clientY;
        visibleRef.current = true;
        setVisible(true);
      }

      posRef.current.targetX = clientX;
      posRef.current.targetY = clientY;

      const nextMode = detectCursorMode(e.target);
      if (nextMode !== modeRef.current) {
        modeRef.current = nextMode;
        setMode(nextMode);
      }

      const dx = clientX - lastSparkRef.current.x;
      const dy = clientY - lastSparkRef.current.y;
      if (dx * dx + dy * dy > 784) {
        lastSparkRef.current.x = clientX;
        lastSparkRef.current.y = clientY;
        spawnSparkle(clientX + 10, clientY + 14);
      }
    };

    const handlePointerDown = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      setPressed(true);
    };

    const handlePointerUp = () => {
      setPressed(false);
    };

    const handleMouseLeave = () => {
      visibleRef.current = false;
      setVisible(false);
      setPressed(false);
      document.documentElement.classList.remove("whimsical-cursor-active");
    };

    const animate = () => {
      const pos = posRef.current;
      pos.x += (pos.targetX - pos.x) * 0.42;
      pos.y += (pos.targetY - pos.y) * 0.42;

      if (cursorRef.current) {
        cursorRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0)`;
      }

      rafId = window.requestAnimationFrame(animate);
    };

    rafId = window.requestAnimationFrame(animate);
    window.addEventListener("pointermove", handlePointerMove, { passive: true });
    window.addEventListener("pointerdown", handlePointerDown, { passive: true });
    window.addEventListener("pointerup", handlePointerUp, { passive: true });
    document.documentElement.addEventListener("mouseleave", handleMouseLeave);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", handlePointerMove);
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("pointerup", handlePointerUp);
      document.documentElement.removeEventListener("mouseleave", handleMouseLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  const isInteractive = mode === "interactive";
  const isCard = mode === "card";

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[100] overflow-hidden">
      {/* Sparkle Trail Pool */}
      {TRAIL_COLORS.length > 0 &&
        Array.from({ length: TRAIL_POOL_SIZE }).map((_, index) => {
          const fill = TRAIL_COLORS[index % TRAIL_COLORS.length];
          return (
            <div
              key={index}
              ref={(el) => {
                trailRefs.current[index] = el;
              }}
              className="fixed left-0 top-0 -ml-2 -mt-2 opacity-0 will-change-transform"
            >
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none">
                <path
                  d="M8 1L9.7 6.3L15 8L9.7 9.7L8 15L6.3 9.7L1 8L6.3 6.3L8 1Z"
                  fill={fill}
                  stroke="#2B2623"
                  strokeOpacity="0.65"
                  strokeWidth="1"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          );
        })}

      {/* Main Whimsical Pointer */}
      <div
        ref={cursorRef}
        className={`fixed left-0 top-0 will-change-transform transition-opacity duration-150 ${
          visible ? "opacity-100" : "opacity-0"
        }`}
      >
        {/* Soft dashed aura ring on interactive targets or project cards */}
        <div
          className={`absolute -left-3.5 -top-3.5 size-9 rounded-full border border-dashed transition-all duration-200 ${
            isInteractive
              ? "scale-100 border-espresso/45 bg-butter/40 opacity-100"
              : isCard
                ? "scale-110 border-[#E899A8] bg-blush/35 opacity-100"
                : "scale-50 border-transparent opacity-0"
          }`}
        />

        {/* Rounded Whimsical Arrow + Orbiting Mini Star */}
        <div
          className={`relative -left-1 -top-1 transition-transform duration-150 ease-out ${
            pressed
              ? "scale-90"
              : isInteractive
                ? "scale-115 -rotate-6"
                : isCard
                  ? "scale-110 -rotate-3"
                  : "scale-100"
          }`}
        >
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <path
              d="M5.5 4.5C5.2 3.7 6.1 3 6.9 3.4L21.8 11.4C22.7 11.9 22.5 13.2 21.5 13.5L14.8 15.2L12.1 21.7C11.7 22.6 10.4 22.6 10 21.7L5.5 4.5Z"
              fill={isInteractive ? "#F9E79F" : "#F5C6CE"}
              stroke="#2B2623"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            {/* Tiny sparkle companion */}
            <path
              d="M22.5 18.5L23.5 21L26 22L23.5 23L22.5 25.5L21.5 23L19 22L21.5 21L22.5 18.5Z"
              fill={isInteractive ? "#F5C6CE" : "#F9E79F"}
              stroke="#2B2623"
              strokeWidth="1.1"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
    </div>
  );
}
