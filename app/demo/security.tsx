"use client";

import { createTimeline, stagger } from "animejs";
import { useEffect, useRef, useState } from "react";
import { Building2, FileLock2, UserRoundCheck, UserRoundX } from "lucide-react";
import "./security.css";

const stages = [
  [
    "Private by default",
    "Each business will have its own file. Its bank records will stay separate from every other client’s, even within the same practice.",
  ],
  [
    "Share read-only access",
    "The owner will choose who can view bank data. RNWY will check the permission on each request. Read access won’t allow payments or transfers.",
  ],
  [
    "Revoke access",
    "Once the owner removes permission, the next request will be blocked. The business will keep its bank connection and records.",
  ],
];

function AccessIllustration({ stage }: { stage: number }) {
  const box = useRef<HTMLDivElement>(null);
  const shared = stage === 1;
  useEffect(() => {
    const root = box.current!;
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    if (reduced.matches) return;
    const flow = createTimeline({ autoplay: false })
      .add(
        root.querySelectorAll(".rings circle"),
        {
          scale: [0.72, 1],
          opacity: [0, 0.4],
          delay: stagger(110),
          duration: 1100,
          ease: "outQuad",
        },
        0,
      )
      .add(root.querySelector(".shield")!, { scale: [0.85, 1.04, 1], duration: 800, ease: "outQuart" }, 0)
      .add(
        root.querySelector(".wire")!,
        {
          strokeDashoffset: stage === 2 ? [0, 50] : [100, shared ? 0 : 50],
          duration: 1050,
          ease: "inOutQuad",
        },
        0,
      )
      .add(
        root.querySelectorAll(".packet"),
        {
          translateX: [0, shared ? 442 : 190],
          opacity: [0, 1, 1, 0],
          delay: stagger(70),
          duration: 1150,
          ease: "inOutQuad",
        },
        0,
      )
      .add(root.querySelector(".practice")!, { scale: [1, 1.12, 1], duration: 500 }, 850);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          flow.play();
          observer.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      flow.revert();
    };
  }, [stage, shared]);

  return (
    <div className="access-visual" ref={box}>
      <div className="connection" aria-hidden="true">
        <svg viewBox="0 0 600 360">
          <defs>
            <linearGradient id="enamel" x2="1" y2="1">
              <stop stopColor="#dbffa0" />
              <stop offset=".55" stopColor="#88cc80" />
              <stop offset="1" stopColor="#3a9067" />
            </linearGradient>
            <path
              id="crest"
              d="M0 -92 Q40 -68 82 -62 V-10 Q82 65 0 99 Q-82 65 -82 -10 V-62 Q-40 -68 0 -92Z"
            />
          </defs>
          <g className="rings" fill="none" stroke="#90c890" strokeOpacity=".6" opacity=".6">
            {[121, 151, 186, 225].map((r) => (
              <circle key={r} cx="300" cy="180" r={r} opacity=".4" strokeDasharray={r % 2 ? "2 5" : "none"} />
            ))}
          </g>
          <path d="M79 180H521" stroke="#90c890" strokeDasharray="4 6" />
          <path
            className="wire"
            d="M79 180H521"
            pathLength="100"
            strokeDasharray="100"
            strokeDashoffset={shared ? 0 : 50}
            stroke="var(--lime)"
            strokeWidth="2"
          />
          {Array.from({ length: 6 }, (_, i) => (
            <circle className="packet" key={i} cx="79" cy="180" r={5 - i * 0.55} fill="white" opacity="0" />
          ))}
          <g transform="translate(300 180)">
            <g className="shield">
              <use href="#crest" fill="#38775b" y="7" stroke="#88ac78" strokeWidth="2" />
              <use href="#crest" fill="url(#enamel)" stroke="#d7ffae" strokeWidth="2" />
              <use href="#crest" transform="scale(.9)" fill="none" stroke="#fff9" />
              {shared ? (
                <path
                  d="M-31 -2 -9 20 33 -26"
                  stroke="#143d31"
                  strokeWidth="12"
                  strokeLinecap="round"
                  fill="none"
                />
              ) : (
                <g fill="#143d31">
                  <path d="M-20 1v-20a20 20 0 0 1 40 0V1" stroke="#143d31" strokeWidth="9" fill="none" />
                  <rect x="-32" y="-8" width="64" height="48" rx="9" />
                  <circle cy="13" r="6" fill="var(--lime)" />
                  <path d="M0 13v11" stroke="var(--lime)" strokeWidth="5" />
                </g>
              )}
            </g>
          </g>
        </svg>
        <span className="owner">
          <Building2 />
          Business
        </span>
        <span className={shared ? "practice granted" : "practice"}>
          {shared ? <UserRoundCheck /> : <UserRoundX />}Accountant
        </span>
      </div>
      <p role="status">
        <FileLock2 size={18} />
        {["Business only", "Accountant can view", "Accountant access revoked"][stage]}
      </p>
    </div>
  );
}

export function Security() {
  const [stage, setStage] = useState(0);
  return (
    <section id="security" className="security">
      <div className="wrap">
        <div>
          <p className="kicker">Security preview</p>
          <h2>
            Bank data stays with <em>the business.</em>
          </h2>
          <div className="permissions">
            {stages.map(([title, copy], i) => (
              <div key={title}>
                <button aria-pressed={i === stage} onClick={() => setStage(i)}>
                  <span>0{i + 1}</span>
                  {title}
                </button>
                {i === stage && <p>{copy}</p>}
              </div>
            ))}
          </div>
        </div>
        <AccessIllustration stage={stage} />
        <div className="safeguards">
          <details>
            <summary>How will bank connections work?</summary>
            <p>
              The plan is to use a licensed Account Information Service Provider. The business owner will
              approve a read-only connection with their bank and can withdraw permission. RNWY won’t need the
              bank password.
            </p>
          </details>
          <details>
            <summary>Where will receipts go?</summary>
            <p>
              The plan is for WhatsApp to pass each photo to RNWY for matching in the business’s private file.
              The security design includes encryption in transit, in storage and for backups, with a record of
              changes to access.
            </p>
          </details>
          <details>
            <summary>Can I export or delete records?</summary>
            <p>
              We’re planning spreadsheet exports and a way to request deletion. Some records may need to be
              kept to meet retention requirements.
            </p>
          </details>
        </div>
      </div>
    </section>
  );
}
