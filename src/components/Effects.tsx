"use client";

import AOS from "aos";
import "aos/dist/aos.css";
import confetti from "canvas-confetti";
import { CountUp } from "countup.js";
import lottie from "lottie-web";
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

// Animasi Lottie kaca pembesar minimal (inline JSON, 0 request jaringan)
const SEARCH_EMPTY_LOTTIE = {
  v: "5.7.4",
  fr: 30,
  ip: 0,
  op: 60,
  w: 120,
  h: 120,
  nm: "empty-search",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "glass",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [-10] },
            { t: 30, s: [10] },
            { t: 60, s: [-10] },
          ],
        },
        p: {
          a: 1,
          k: [
            { t: 0, s: [60, 56, 0] },
            { t: 30, s: [60, 62, 0] },
            { t: 60, s: [60, 56, 0] },
          ],
        },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [-6, -6] },
          s: { a: 0, k: [44, 44] },
          nm: "circle",
        },
        {
          ty: "st",
          c: { a: 0, k: [0.063, 0.165, 0.263, 1] },
          w: { a: 0, k: 6 },
          lc: 2,
          lj: 2,
          nm: "stroke",
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.718, 0.875, 0.984, 0.65] },
          nm: "fill",
        },
        {
          ty: "rc",
          p: { a: 0, k: [17, 17] },
          s: { a: 0, k: [8, 26] },
          r: { a: 0, k: 4 },
          nm: "handle",
        },
      ],
    },
  ],
};

/** Animasi ilustrasi Lottie saat hasil pencarian kosong. */
export function EmptySearchLottie({ message }: { message: string }) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const anim = lottie.loadAnimation({
      container: el,
      renderer: "svg",
      loop: !prefersReduced(),
      autoplay: !prefersReduced(),
      animationData: SEARCH_EMPTY_LOTTIE,
    });
    return () => anim.destroy();
  }, []);

  return (
    <div className="flex flex-col items-center justify-center py-6 text-center">
      <div ref={boxRef} className="w-20 h-20 mb-2" aria-hidden="true" />
      <p className="m-0 text-sm text-muted font-medium">{message}</p>
    </div>
  );
}
