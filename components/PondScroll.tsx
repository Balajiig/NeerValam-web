"use client";

import { useEffect, useRef } from "react";

/** The pond stays in view while the visitor scrolls, and scrolling removes the silt. */
export default function PondScroll() {
  const track = useRef<HTMLDivElement>(null);
  const pond = useRef<HTMLDivElement>(null);
  const silt = useRef<SVGPathElement>(null);
  const siltTop = useRef<SVGPathElement>(null);
  const waterLabel = useRef<SVGTextElement>(null);
  const siltLabel = useRef<SVGTextElement>(null);
  const mound = useRef<SVGGElement>(null);
  const arm = useRef<SVGGElement>(null);
  const status = useRef<HTMLSpanElement>(null);
  const bar = useRef<HTMLElement>(null);

  useEffect(() => {
    let last = -1;
    let frame = 0;

    // v runs from 0 (full of silt) to 100 (fully restored)
    const draw = (v: number) => {
      const y = 322 + v * 1.95;
      const top = `M300 ${y - 14}Q500 ${y + 12} 700 ${y}T1100 ${y - 14}`;
      const size = 0.35 + v / 110;
      silt.current?.setAttribute("d", `${top}V560H300Z`);
      siltTop.current?.setAttribute("d", top);
      waterLabel.current?.setAttribute("y", String(Math.min(400, (262 + y) / 2 + 14)));
      siltLabel.current?.setAttribute("y", String((y + 515) / 2 + 12));
      siltLabel.current?.setAttribute("opacity", v > 72 ? "0" : "1");
      mound.current?.setAttribute("transform", `translate(${1280 * (1 - size)} ${262 * (1 - size)}) scale(${size})`);
      arm.current?.setAttribute("transform", `rotate(${-9 * (1 - Math.cos((v / 100) * Math.PI * 10))} 1090 206)`);
      if (status.current) status.current.textContent = v >= 97 ? "Full depth" : v < 8 ? "Full of silt" : "Getting deeper";
      if (bar.current) bar.current.style.transform = `scaleX(${v / 100})`;
    };

    const update = () => {
      frame = 0;
      if (!track.current || !pond.current) return;
      const box = track.current.getBoundingClientRect();
      const travel = box.height - pond.current.offsetHeight;
      const done = (parseFloat(getComputedStyle(pond.current).top) - box.top) / travel;
      const v = Math.round(Math.min(1, Math.max(0, (done - 0.06) / 0.8)) * 1000) / 10;
      if (v !== last) draw((last = v));
    };
    const ask = () => {
      frame ||= requestAnimationFrame(update);
    };

    update();
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    return () => {
      cancelAnimationFrame(frame);
      removeEventListener("scroll", ask);
      removeEventListener("resize", ask);
    };
  }, []);

  return (
    <div className="track" ref={track}>
      <div className="pond" ref={pond}>
<svg viewBox="0 0 1400 600" preserveAspectRatio="xMidYMax slice" role="img" aria-label="Cross-section of a village pond with a layer of silt under the water">
<defs><linearGradient id="sky" x2="0" y2="1"><stop stopColor="#e9e9e6"/><stop offset="1" stopColor="#ffffff"/></linearGradient>
<linearGradient id="wat" x2="0" y2="1"><stop stopColor="#02b0fa"/><stop offset="1" stopColor="#007fb8"/></linearGradient>
<clipPath id="bas"><path d="M330 262C400 268 430 400 520 470C600 530 810 530 890 470C980 400 1000 268 1070 262Z"/></clipPath></defs>
<rect width="1400" height="600" fill="url(#sky)"/><circle cx="640" cy="86" r="40" fill="#ffffff"/>
<path d="M0 220Q160 120 330 196T700 170T1060 190T1400 140V320H0Z" fill="#d9d9d6"/><path d="M0 250Q220 180 460 236T960 222T1400 210V330H0Z" fill="#bcbdbd"/>
<g><path d="M205 262V160q4-14 12 0v102Z" fill="#111"/><path d="M212 162q-60-30-84 14q46-18 84-8q-50 4-58 46q30-34 60-40q34 10 50 44q2-44-44-52q46-8 78 16q-22-50-86-20Z" fill="#111"/></g>
<g><path d="M250 262v-46h62v46Z" fill="#fff"/><path d="M290 216h22v46h-22Z" fill="#d3dde2"/><path d="M238 220l43-34 43 34Z" fill="#02b0fa"/><path d="M271 234h16v28h-16Z" fill="#111"/></g>
<path d="M0 262H1400V600H0Z" fill="#30363a"/><path d="M0 330Q350 350 420 400Q520 560 700 562T990 400Q1050 350 1400 330V600H0Z" fill="#1f2326"/><path d="M0 470Q380 480 480 560Q560 600 700 600H0ZM1400 470Q1020 480 920 560Q840 600 700 600H1400Z" fill="#0d0f10"/>
<path d="M0 256Q180 246 336 262L330 276Q160 266 0 274ZM1400 256Q1220 246 1064 262L1070 276Q1240 266 1400 274Z" fill="#000"/>
<g clipPath="url(#bas)"><rect x="300" y="250" width="800" height="300" fill="url(#wat)"/><path d="M300 266H1100" stroke="#c9f0ff" strokeWidth="7"/>
<path ref={silt} fill="#98a3a9"/><path ref={siltTop} fill="none" stroke="#c6ced2" strokeWidth="7"/></g>
<g fill="none" stroke="#c9f0ff" strokeWidth="4" strokeLinecap="round" opacity=".7"><path d="M470 290h70M620 302h110M850 288h60"/></g>
<text ref={waterLabel} x="700" y="308" textAnchor="middle" fontSize="32" fontWeight="800" fill="#fff">Water</text><text ref={siltLabel} x="700" y="440" textAnchor="middle" fontSize="32" fontWeight="800" fill="#000">Silt</text>
<g ref={mound}><path d="M1190 262q50-62 100-20q26 4 44 20Z" fill="#98a3a9"/><path d="M1215 250q36-34 66-14" stroke="#c6ced2" strokeWidth="6" fill="none"/></g>
<g><rect x="1062" y="236" width="122" height="28" rx="14" fill="#000"/><circle cx="1078" cy="250" r="8" fill="#98a3a9"/><circle cx="1123" cy="250" r="8" fill="#98a3a9"/><circle cx="1168" cy="250" r="8" fill="#98a3a9"/>
<path d="M1082 236v-32h100v32Z" fill="#ffffff"/><path d="M1140 204h42v32h-42Z" fill="#c6ced2"/><path d="M1086 206v-50h46l10 50Z" fill="#ffffff"/><path d="M1093 198v-34h32l7 34Z" fill="#02b0fa"/>
<g ref={arm} fill="none" strokeLinejoin="round" strokeLinecap="round"><path d="M1090 208L1010 122L950 196" stroke="#c6ced2" strokeWidth="17"/><path d="M1090 204L1010 118L950 192" stroke="#ffffff" strokeWidth="9"/><path d="M934 190h34l-4 34q-22 14-40-6Z" fill="#000" stroke="none"/></g></g>
</svg>
        <div className="ctl" aria-hidden="true">
          <div>
            <b>Removing the silt</b>
            <span ref={status}>Full of silt</span>
          </div>
          <i>
            <u ref={bar} />
          </i>
        </div>
      </div>
    </div>
  );
}
