"use client";

import { Check, CheckCheck, Coffee, ShoppingBag, Flower2, Landmark, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Stack } from "./stack";
import "./match.css";

function WhatsApp() {
  return (
    <svg className="whatsapp" viewBox="0 0 40 40">
      <circle cx="20" cy="20" r="20" fill="#22bf64" />
      <path d="M9 32l1.5-6a12 12 0 1 1 4.5 4.5Z" fill="none" stroke="white" strokeWidth="2" />
      <path
        fill="white"
        d="M16 13c-1.6 0-3 2-2.7 4 1 5 7 10.1 11 9.5 2-.4 3-2.8 2.6-3.5l-3.7-1.8c-1-.3-1.6 2.5-2.8 1.7-1.5-.8-3.1-2.3-3.8-3.8-.5-1 1.8-1.6 1.4-2.7L16.8 13Z"
      />
    </svg>
  );
}

const receipts = [
  { icon: Coffee, name: "Elm Street Café", amount: "48.60", day: "12", time: "10:24" },
  { icon: ShoppingBag, name: "Quay Stationery", amount: "85.00", day: "11", time: "14:05" },
  { icon: Flower2, name: "Ivy Lane Florist", amount: "37.50", day: "10", time: "09:48" },
];

function PaymentMatch({ amount }: { amount: string }) {
  return (
    <g transform="translate(321 116)" textAnchor="middle" fill="#184734" fontSize="18" fontWeight="650">
      {[-1, 1].map((side) => (
        <g key={side} data-pair="" opacity="0">
          <rect x="-47" y="-19" width="94" height="38" rx="19" fill="#fafff5" stroke="#a2c28e" />
          <text y="6">{side === 1 ? "−" : ""}€{amount}</text>
        </g>
      ))}
      <g data-matched="">
        <rect x="-102" y="-21" width="204" height="42" rx="21" fill="#e1f6cc" stroke="#a2c28e" />
        <path d="M-89 0l5 5 10-11" stroke="currentColor" fill="none" strokeWidth="3" strokeLinecap="round" />
        <text x="13" y="6" fontSize="16.5">Payment matched</text>
      </g>
    </g>
  );
}

export function Match({ filing = false }: { filing?: boolean }) {
  const [index, setIndex] = useState(0);
  const { icon: Icon, name, amount, day, time } = receipts[index];
  const box = useRef<HTMLElement>(null);
  const playback = useRef<(pause: boolean) => void>(() => {});
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    const root = box.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let stopped = false;
    playback.current = (value) => {
      stopped = value;
    };
    let disposed = false;
    let stop: (() => void) | undefined;
    import("./motion").then(({ animateMatch }) => {
      if (disposed) return;
      const animation = animateMatch(root, () => setIndex((i) => (i + 1) % receipts.length));
      let visible = false;
      function update() {
        if (reduced.matches) animation.pause().seek(0);
        else if (visible && !stopped) animation.play();
        else animation.pause();
      }
      playback.current = (value) => {
        stopped = value;
        update();
      };
      const observer = new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        update();
      });
      observer.observe(root);
      reduced.addEventListener("change", update);
      stop = () => {
        observer.disconnect();
        reduced.removeEventListener("change", update);
        animation.pause();
      };
    });
    return () => {
      disposed = true;
      stop?.();
    };
  }, []);

  return (
    <figure
      className="scene"
      ref={box}
      aria-label={
        filing
          ? "Product preview. RNWY matches receipts to bank payments before your practice submits the VAT3 return to Revenue."
          : "Product preview. RNWY pairs receipts sent over WhatsApp with bank payments of the same amount for review."
      }
    >
      <div aria-hidden="true">
        <svg className="world" viewBox="0 0 660 560">
          <g fill="none" stroke="#719165" strokeWidth="1">
            <g opacity=".32" transform="translate(330 276) rotate(-23)">
              <ellipse rx="330" ry="172" />
              <ellipse rx="375" ry="208" strokeDasharray="2 6" />
              <circle cx="-330" r="4" fill="#78a75b" />
              <circle cx="330" r="4" fill="#78a75b" />
            </g>
            <circle cx="330" cy="268" r="225" opacity=".23" />
            <path
              strokeDasharray="4 5"
              strokeWidth="1.6"
              d="M123 210 C148 316 226 273 330 226 M510 173 C513 253 464 240 330 226 M345 296 C345 374 247 372 247 452"
            />
            <path d="M44 344h12m-6 -6v12M340 52h12m-6 -6v12M587 385h12m-6 -6v12M146 472h12m-6 -6v12" />
          </g>
          {Array.from({ length: 12 }, (_, i) => (
            <circle key={i} data-spark="" transform="scale(0)" r={6} fill="#69a64e" stroke="white" />
          ))}
          {Array.from({ length: 32 }, (_, i) => (
            <circle
              key={i}
              data-orbit=""
              transform="scale(0)"
              r={i % 2 ? 2 : 3.5}
              fill={i % 2 ? "#87ac6e" : "#6e9c54"}
              opacity=".8"
            />
          ))}
          {filing && <PaymentMatch amount={amount} />}
          <Stack />
        </svg>
        <div className="paper" data-input="">
          <div className="slip">
            <Icon size="20" />
            <b data-amount="">{name}</b>
            <small data-amount="">{day} DEC 2026</small>
            <span className="scan" />
            <div className="lines" />
            <strong data-amount="">€{amount}</strong>
            <div className="barcode" />
          </div>
          <WhatsApp />
          <span className="sent">
            {time} <CheckCheck />
          </span>
        </div>
        <div className="bank sample" data-input="">
          <span className="badge">
            <Landmark />
          </span>
          <div>
            Bank payment<strong data-amount="">−€{amount}</strong>
          </div>
        </div>
        <div className="result sample" data-result="">
          <span className="badge" data-check="">
            <Check strokeWidth={2.5} />
          </span>
          {filing ? (
            <>
              <div>
                <strong>Submit to Revenue</strong>After your sign-off
              </div>
              <b>VAT3</b>
            </>
          ) : (
            <>
              <div>
                <strong>Receipt matched</strong>Ready for review
              </div>
              <b data-amount="">€{amount}</b>
            </>
          )}
        </div>
      </div>
      <figcaption>
        Product preview
        <button
          onClick={() => {
            playback.current(!paused);
            setPaused(!paused);
          }}
          aria-label={paused ? "Play animation" : "Pause animation"}
        >
          {paused ? <Play /> : <Pause />}
        </button>
      </figcaption>
    </figure>
  );
}
