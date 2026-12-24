"use client";

import lottie from "lottie-web";
import { useEffect, useRef } from "react";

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
        { ty: "el", p: { a: 0, k: [-6, -6] }, s: { a: 0, k: [44, 44] }, nm: "circle" },
        { ty: "st", c: { a: 0, k: [0.063, 0.165, 0.263, 1] }, w: { a: 0, k: 6 }, lc: 2, lj: 2, nm: "stroke" },
        { ty: "fl", c: { a: 0, k: [0.718, 0.875, 0.984, 0.65] }, nm: "fill" },
        { ty: "rc", p: { a: 0, k: [17, 17] }, s: { a: 0, k: [8, 26] }, r: { a: 0, k: 4 }, nm: "handle" },
      ],
    },
  ],
};

/** Animasi ilustrasi Lottie saat hasil pencarian kosong (di-lazy-load hanya saat kosong). */
export default function EmptySearchLottie({ message }: { message: string }) {
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const anim = lottie.loadAnimation({
      container: el,
      renderer: "svg",
      loop: !reduced,
      autoplay: !reduced,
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
