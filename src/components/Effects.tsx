"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import confetti from "canvas-confetti";
import { CountUp } from "countup.js";
import { useEffect, useRef, type ReactNode } from "react";
import VanillaTilt from "vanilla-tilt";

const prefersReduced = () =>
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Inisialisasi global AOS untuk animasi muncul halus saat digulir. */
export function AosInit() {
  useEffect(() => {
    AOS.init({
      once: true,
      duration: 550,
      easing: "ease-out-cubic",
      offset: 36,
      disable: () => prefersReduced(),
    });
  }, []);
  return null;
}

/** Pembungkus kartu 3D miring mengikuti kursor dengan kilau (vanilla-tilt). */
export function TiltCard({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced() || window.matchMedia("(pointer: coarse)").matches) return;
    VanillaTilt.init(el, {
      max: 8,
      speed: 350,
      glare: true,
      "max-glare": 0.18,
      scale: 1.02,
    });
    const inst = (el as HTMLDivElement & { vanillaTilt?: { destroy: () => void } }).vanillaTilt;
    return () => inst?.destroy();
  }, []);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

/** Angka berhitung naik menggunakan CountUp.js. */
export function CountUpNumber({
  end,
  duration = 1.1,
  className = "",
}: {
  end: number;
  duration?: number;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (prefersReduced()) {
      el.textContent = String(end);
      return;
    }
    const cu = new CountUp(el, end, { duration, useEasing: true });
    if (!cu.error) cu.start();
    else el.textContent = String(end);
  }, [end, duration]);

  return (
    <span ref={ref} className={className}>
      {end}
    </span>
  );
}

/** Memicu semburan konfeti (canvas-confetti) dengan menghormati prefers-reduced-motion. */
export function fireConfetti() {
  if (prefersReduced()) return;
  confetti({
    particleCount: 55,
    spread: 65,
    origin: { y: 0.65 },
    colors: ["#102a43", "#ffd447", "#f78c6b", "#b7dffb", "#7ec850"],
  });
}
