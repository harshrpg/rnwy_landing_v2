"use client";

import { animate, stagger } from "animejs";
import {
  ArrowRight,
  Check,
  Coffee,
  FileCheck2,
  Fuel,
  Landmark,
  MailCheck,
  MessageCircle,
  Paperclip,
  ReceiptText,
  ShoppingBag,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import "./workflow.css";

const bank = {
  icon: Landmark,
  title: "Connect the bank",
  description: "The business owner will approve a read-only connection with their own bank.",
};
const receipt = {
  icon: MessageCircle,
  title: "Send a receipt",
  description: "One photo on WhatsApp will be enough. Clients won’t need to download another app.",
};
const practiceSteps = [
  bank,
  receipt,
  {
    icon: Paperclip,
    title: "Review and match",
    description:
      "Your team will review suggested matches, check payments against receipts and follow up on missing items.",
  },
  {
    icon: FileCheck2,
    title: "Submit to Revenue",
    description:
      "Once your practice signs off, you’ll be able to submit the VAT3 return to Revenue through ROS.",
  },
];
const ownerSteps = [
  {
    icon: MailCheck,
    title: "Accept your invite",
    description: "Your accountant will invite you to connect your business. You’ll decide what to share.",
  },
  bank,
  {
    ...receipt,
    title: "Send receipts on WhatsApp",
    description: "Take a photo as you go. Your accountant will see the receipt next to the payment.",
  },
];
const entries = [
  { icon: Coffee, name: "Elm Street Café", amount: "48.60", date: "12 Dec", ref: "1042" },
  { icon: ShoppingBag, name: "Quay Stationery", amount: "85.00", date: "11 Dec", ref: "1041" },
  { icon: Fuel, name: "Park Road Fuel", amount: "62.30", date: "09 Dec", ref: null },
];

export function Workflow({ business = false }) {
  const steps = business ? ownerSteps : practiceSteps;
  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState(0);
  const sheet = useRef<HTMLDivElement>(null);
  const selected = entries[picked];
  const invite = business && step === 0;
  const stage = step - Number(business);
  const titles = ["Bank transactions", "WhatsApp receipts", "Suggested matches"];

  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const elements = sheet.current!.querySelectorAll(".record,.proof");
    const animation = animate(elements, {
      y: [12, 0],
      opacity: [0.3, 1],
      ease: "outQuart",
      duration: 550,
      delay: stagger(75),
    });
    return () => {
      animation.revert();
    };
  }, [step]);

  return (
    <>
      <div className="ribbon">
        <ol className="wrap">
          {steps.map(({ title, icon: Icon }, i) => (
            <li key={title}>
              <a href="#how-it-works" onClick={() => setStep(i)}>
                <Icon />
                {title}
              </a>
              {i < steps.length - 1 && <ArrowRight aria-hidden="true" />}
            </li>
          ))}
        </ol>
      </div>
      <section className="wrap block" id="how-it-works">
        <p className="kicker">How it will work</p>
        <div className="pair">
          <h2>
            {business ? (
              <>
                Less paperwork, <em>every two months.</em>
              </>
            ) : (
              <>
                The return is quick. <em>Getting there isn’t.</em>
              </>
            )}
          </h2>
          <p>
            {business
              ? "Receipts in the van, the drawer and three inboxes. With RNWY, you’ll send them as you go and your records will build up before the VAT deadline."
              : "Emailing for statements. Waiting for receipts. Asking what a payment was for. Then doing it all again two months later. Here’s how RNWY will bring it together."}
          </p>
        </div>
        <div className="walkthrough">
          <div className="steps">
            {steps.map(({ title, description }, i) => (
              <button key={title} aria-pressed={i === step} onClick={() => setStep(i)}>
                <span>0{i + 1}</span> {title}
                {i === step && <small>{description}</small>}
              </button>
            ))}
          </div>
          <div className="sheet" ref={sheet}>
            <div className="sheet-bar">
              Oak Street Studio <span>Sample file</span>
            </div>
            {invite ? (
              <div className="invite record">
                <MailCheck size={52} /> <h3>Invitation to connect</h3>
                <p>Your accountant would like to view your VAT records.</p>
              </div>
            ) : stage === 3 ? (
              <div className="invite record">
                <FileCheck2 size={52} />
                <h3>VAT3 return</h3>
                <p>Ready for your sign-off before submission to Revenue through ROS.</p>
              </div>
            ) : (
              <>
                <h3>{titles[stage]}</h3>
                {entries.map(({ icon: Icon, name, amount, ref }, i) => (
                  <button
                    key={name}
                    className="record"
                    aria-pressed={i === picked}
                    onClick={() => setPicked(i)}
                  >
                    <Icon size={20} />
                    {name}
                    {stage > 0 && (
                      <span className={ref ? "" : "missing"}>
                        {ref ? (stage === 1 ? "Received" : "Matched") : "Missing"}
                      </span>
                    )}
                    <b>€{amount}</b>
                  </button>
                ))}
                <div className="proof" aria-live="polite">
                  {stage === 0 ? (
                    <>
                      <Landmark /> {selected.date} · Card payment · €{selected.amount}
                    </>
                  ) : selected.ref ? (
                    <>
                      <ReceiptText />
                      Receipt #{selected.ref} · {selected.date} · €{selected.amount} <Check />
                    </>
                  ) : (
                    <>
                      <MessageCircle /> {business ? "Send" : "Ask for"} the receipt from {selected.date}
                    </>
                  )}
                </div>
              </>
            )}
          </div>
        </div>
        <div className="pair notes">
          <h3>{business ? "Your accountant stays in charge" : "See where every number came from"}</h3>
          <p>
            {business
              ? "RNWY will organise your records for your accountant. They’ll still prepare and file your returns, choose the plan and explain any cost to you."
              : "Select any payment in this sample file to see its source. We’re designing RNWY to keep a record of every change and give your team one login for separate client files."}
          </p>
        </div>
      </section>
    </>
  );
}
