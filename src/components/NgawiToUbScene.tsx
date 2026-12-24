"use client";

import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin);

/** Ilustrasi Ngawi -> Rektorat UB: tokoh "kamu" berjalan mengikuti garis saat digulir (GSAP). */
export function NgawiToUbScene() {
  const scopeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (
      typeof window === "undefined" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const ctx = gsap.context(() => {
      // Desktop scene path walk
      gsap.to("#kamu-walker-desktop", {
        motionPath: {
          path: "#ngawi-path-desktop",
          align: "#ngawi-path-desktop",
          alignOrigin: [0.5, 0.92],
        },
        ease: "none",
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top 85%",
          end: "bottom 15%",
          scrub: 0.8,
        },
      });

      // Mobile scene path walk
      gsap.to("#kamu-walker-mobile", {
        motionPath: {
          path: "#ngawi-path-mobile",
          align: "#ngawi-path-mobile",
          alignOrigin: [0.5, 0.92],
        },
        ease: "none",
        scrollTrigger: {
          trigger: scopeRef.current,
          start: "top 85%",
          end: "bottom 15%",
          scrub: 0.8,
        },
      });
    }, scopeRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={scopeRef} className="relative w-full mt-4 overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute inset-x-0 bottom-0 h-[18.92%] bg-[#7ec850] border-t-[2.5px] sm:border-t-[3px] border-navy"
      />

      {/* Mobile compact scene (< sm) */}
      <div className="relative z-10 sm:hidden px-3">
        <svg
          role="img"
          aria-label="Ilustrasi perjalanan siswa dari Ngawi menuju Gedung Rektorat Universitas Brawijaya"
          viewBox="0 0 560 185"
          className="w-full h-auto block"
        >
          <rect x="0" y="150" width="560" height="35" fill="#7ec850" />
          <line x1="0" y1="150" x2="560" y2="150" stroke="#102a43" strokeWidth="3" />
          <path
            id="ngawi-path-mobile"
            d="M 115 167 Q 250 162, 345 167"
            fill="none"
            stroke="#fdf9ef"
            strokeWidth="3.5"
            strokeDasharray="7 7"
          />
          {/* Ngawi */}
          <rect x="26" y="45" width="70" height="26" rx="8" fill="#ffd447" stroke="#102a43" strokeWidth="2.5" />
          <text x="61" y="63" textAnchor="middle" fontSize="13" fontWeight="800" fill="#102a43">
            Ngawi
          </text>
          <polygon points="16,112 61,80 106,112" fill="#f78c6b" stroke="#102a43" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="26" y="112" width="70" height="44" fill="#fdf9ef" stroke="#102a43" strokeWidth="2.5" />
          <rect x="52" y="128" width="18" height="28" fill="#176b87" stroke="#102a43" strokeWidth="2" />

          {/* Student */}
          <g id="kamu-walker-mobile" className="animate-walk">
            <ellipse cx="140" cy="70" rx="22" ry="11" fill="white" stroke="#102a43" strokeWidth="2" />
            <text x="140" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fill="#102a43">
              kamu
            </text>
            <rect x="113" y="110" width="12" height="20" rx="4" fill="#f78c6b" stroke="#102a43" strokeWidth="2" />
            <circle cx="132" cy="98" r="9" fill="#ffd447" stroke="#102a43" strokeWidth="2" />
            <rect x="124" y="108" width="16" height="24" rx="4" fill="#176b87" stroke="#102a43" strokeWidth="2" />
            <line x1="128" y1="132" x2="123" y2="152" stroke="#102a43" strokeWidth="3" strokeLinecap="round" />
            <line x1="136" y1="132" x2="143" y2="152" stroke="#102a43" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Rektorat UB */}
          <g>
            <line x1="425" y1="14" x2="425" y2="30" stroke="#102a43" strokeWidth="2.5" />
            <line x1="417" y1="20" x2="433" y2="20" stroke="#102a43" strokeWidth="2.5" />
            <polygon points="425,28 378,56 472,56" fill="#102a43" />
            <polygon points="425,46 362,74 488,74" fill="#102a43" />
            <polygon points="425,64 345,92 505,92" fill="#102a43" />
            <rect x="355" y="92" width="140" height="64" fill="#fdf9ef" stroke="#102a43" strokeWidth="2.5" />
            <rect x="368" y="98" width="114" height="22" fill="white" stroke="#102a43" strokeWidth="2" />
            <text x="425" y="108" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#102a43">
              REKTORAT
            </text>
            <text x="425" y="117" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#102a43">
              UNIVERSITAS BRAWIJAYA
            </text>
            <rect x="401" y="128" width="48" height="28" fill="#102a43" />
            <rect x="410" y="132" width="11" height="24" fill="#b7dffb" />
            <rect x="429" y="132" width="11" height="24" fill="#b7dffb" />
            <line x1="522" y1="88" x2="522" y2="155" stroke="#102a43" strokeWidth="2.5" />
            <g className="animate-flag" style={{ transformOrigin: "522px 96px" }}>
              <rect x="522" y="88" width="28" height="9" fill="#e63946" stroke="#102a43" strokeWidth="1.5" />
              <rect x="522" y="97" width="28" height="9" fill="#ffffff" stroke="#102a43" strokeWidth="1.5" />
            </g>
          </g>
        </svg>
      </div>

      {/* Tablet & Desktop full scene (sm+) */}
      <div className="relative z-10 hidden sm:block max-w-[1120px] mx-auto px-6 md:px-10 lg:px-12">
        <svg
          role="img"
          aria-label="Ilustrasi perjalanan siswa dari Ngawi menuju Gedung Rektorat Universitas Brawijaya"
          viewBox="0 0 1100 185"
          className="w-full h-auto block"
        >
          <rect x="0" y="150" width="1100" height="35" fill="#7ec850" />
          <line x1="0" y1="150" x2="1100" y2="150" stroke="#102a43" strokeWidth="3" />
          <path
            id="ngawi-path-desktop"
            d="M 225 167 Q 480 162, 765 167"
            fill="none"
            stroke="#fdf9ef"
            strokeWidth="4"
            strokeDasharray="8 8"
          />
          <rect x="92" y="45" width="76" height="28" rx="8" fill="#ffd447" stroke="#102a43" strokeWidth="2.5" />
          <text x="130" y="64" textAnchor="middle" fontSize="14" fontWeight="800" fill="#102a43">
            Ngawi
          </text>
          <polygon points="80,112 130,78 180,112" fill="#f78c6b" stroke="#102a43" strokeWidth="2.5" strokeLinejoin="round" />
          <rect x="92" y="112" width="76" height="44" fill="#fdf9ef" stroke="#102a43" strokeWidth="2.5" />
          <rect x="121" y="128" width="18" height="28" fill="#176b87" stroke="#102a43" strokeWidth="2" />
          <rect x="100" y="122" width="14" height="14" fill="#b7dffb" stroke="#102a43" strokeWidth="2" />
          <rect x="146" y="122" width="14" height="14" fill="#b7dffb" stroke="#102a43" strokeWidth="2" />

          {[42, 195, 420, 745, 780, 965].map((cx, i) => (
            <g key={cx}>
              <line x1={cx} y1="135" x2={cx} y2="155" stroke="#102a43" strokeWidth="3" />
              <circle
                cx={cx}
                cy={i % 2 === 0 ? 124 : 120}
                r={i % 2 === 0 ? 16 : 20}
                fill="#439a55"
                stroke="#102a43"
                strokeWidth="2.5"
              />
            </g>
          ))}

          {/* Walking student ("kamu") */}
          <g id="kamu-walker-desktop" className="animate-walk">
            <ellipse cx="240" cy="70" rx="22" ry="11" fill="white" stroke="#102a43" strokeWidth="2" />
            <text x="240" y="74" textAnchor="middle" fontSize="11" fontWeight="700" fill="#102a43">
              kamu
            </text>
            <rect x="213" y="110" width="12" height="20" rx="4" fill="#f78c6b" stroke="#102a43" strokeWidth="2" />
            <circle cx="232" cy="98" r="9" fill="#ffd447" stroke="#102a43" strokeWidth="2" />
            <rect x="224" y="108" width="16" height="24" rx="4" fill="#176b87" stroke="#102a43" strokeWidth="2" />
            <line x1="228" y1="132" x2="223" y2="152" stroke="#102a43" strokeWidth="3" strokeLinecap="round" />
            <line x1="236" y1="132" x2="243" y2="152" stroke="#102a43" strokeWidth="3" strokeLinecap="round" />
          </g>

          {/* Rektorat UB */}
          <g>
            <line x1="870" y1="14" x2="870" y2="30" stroke="#102a43" strokeWidth="2.5" />
            <line x1="862" y1="20" x2="878" y2="20" stroke="#102a43" strokeWidth="2.5" />
            <polygon points="870,28 820,56 920,56" fill="#102a43" />
            <polygon points="870,46 802,74 938,74" fill="#102a43" />
            <polygon points="870,64 784,92 956,92" fill="#102a43" />
            <rect x="795" y="92" width="150" height="64" fill="#fdf9ef" stroke="#102a43" strokeWidth="2.5" />
            <rect x="812" y="98" width="116" height="22" fill="white" stroke="#102a43" strokeWidth="2" />
            <text x="870" y="108" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#102a43">
              REKTORAT
            </text>
            <text x="870" y="117" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#102a43">
              UNIVERSITAS BRAWIJAYA
            </text>
            <rect x="844" y="128" width="52" height="28" fill="#102a43" />
            <rect x="854" y="132" width="12" height="24" fill="#b7dffb" />
            <rect x="874" y="132" width="12" height="24" fill="#b7dffb" />
            <line x1="1015" y1="88" x2="1015" y2="155" stroke="#102a43" strokeWidth="2.5" />
            <g className="animate-flag" style={{ transformOrigin: "1015px 96px" }}>
              <rect x="1015" y="88" width="32" height="10" fill="#e63946" stroke="#102a43" strokeWidth="1.5" />
              <rect x="1015" y="98" width="32" height="10" fill="#ffffff" stroke="#102a43" strokeWidth="1.5" />
            </g>
            <text x="945" y="168" fontSize="11" fontWeight="900" fill="#102a43">
              UB
            </text>
          </g>
        </svg>
      </div>
    </div>
  );
}
