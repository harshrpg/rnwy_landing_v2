import Link from "next/link";
import { ArrowRight, ArrowUp } from "lucide-react";
import { Logo } from "./hero";
import "./closing.css";

const software = [
  "Can I keep Sage, Xero or Big Red Cloud?",
  "Yes. RNWY will organise receipts and bank payments before they go into the accounting software you already use.",
];
const app = [
  "Will clients need another app?",
  "No. We’re designing the receipt flow to work through WhatsApp.",
];
const accountants = [
  [
    "Can RNWY file a VAT3 today?",
    "No. RNWY is coming soon. The first release will focus on collecting, matching, reviewing and exporting records. Filing through ROS is planned for later.",
  ],
  software,
  app,
  [
    "Will RNWY see my clients’ bank passwords?",
    "No. Clients will approve the connection with their own bank.",
  ],
  [
    "What if I have more clients than my plan allows?",
    "You’ll be able to move to the next plan as your practice grows.",
  ],
  [
    "Will we be able to take our data out?",
    "We’re planning spreadsheet exports for records your practice has permission to access.",
  ],
];

const businessQuestions = [
  [
    "Will I need to change accountant?",
    "No. You’ll be able to use RNWY with your own accountant once their practice joins.",
  ],
  software,
  [
    "Will RNWY file my VAT return?",
    "Your accountant will still look after your return. RNWY will help get the records to them.",
  ],
  ["Will I need to download an app?", "You’ll be able to send receipts using WhatsApp."],
  [
    "How much will it cost?",
    "Your accountant will choose the plan, invite you and tell you if there’s anything to pay.",
  ],
  [
    "Will I be able to receive e-invoices?",
    "We’re planning to add e-invoicing through Peppol in a later release.",
  ],
];

export function Closing({ business = false }) {
  return (
    <>
      <section className="wrap pair block questions" id="questions">
        <div>
          <p className="kicker">Questions</p>
          <h2>
            Before <em>we launch.</em>
          </h2>
        </div>
        <div>
          {(business ? businessQuestions : accountants).map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
      <section id="launch" className="block launch">
        <div className="wrap">
          <p className="kicker">{business ? "Waitlist" : "Demos and early access"} · Coming soon</p>
          <h2>
            {business ? (
              <>
                Keep the receipt. <em>Skip the shoebox.</em>
              </>
            ) : (
              <>
                Get in early. <em>Help us get it right.</em>
              </>
            )}
          </h2>
          <p>
            {business
              ? "The waitlist will open here. When it does, you’ll be able to tell us who your accountant is. We’ll only contact them with your permission."
              : "We’ll invite a small group of Irish practices to help shape RNWY, with early pricing, setup support and a direct line to the team. Demo bookings and applications will open here."}
          </p>
          <Link className="button" href={business ? "/" : "/business/"}>
            {business ? "RNWY for accountants" : "RNWY for business"} <ArrowRight />
          </Link>
        </div>
      </section>
    </>
  );
}

export function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="end-links">
          <Logo />
          <a href="#security">Security</a>
          <Link href="/#commitments">Our commitments to accountants</Link>
          <a href="#questions">Questions</a>
          <a href="#top">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
        <div className="colophon">
          <p>
            RNWY is being built in Ireland by Fracto (W3Blndr Ltd). RNWY is software. It is not an accounting
            firm or an authorised payment or account information provider. Bank connections are planned
            through an authorised Account Information Service Provider.
          </p>
          <p>Privacy, terms and contact details coming soon.</p>
        </div>
      </div>
    </footer>
  );
}
