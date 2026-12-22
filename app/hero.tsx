import { ArrowDown, ArrowUpRight } from "lucide-react";
import Link from "next/link";
import "./hero.css";

export function Logo() {
  return (
    <Link href="/" className="logo" aria-label="RNWY home">
      <svg viewBox="0 0 42 26" width="42" aria-hidden="true">
        <path fill="currentColor" d="M0 1 42 13 0 25 14 13Z" />
      </svg>
      RNWY
    </Link>
  );
}

export function Hero({ business = false, children }: { business?: boolean; children?: React.ReactNode }) {
  return (
    <section className={business ? "hero business" : "hero"}>
      <div className="wrap hero-inner">
        <div className="intro">
          <p className="kicker">
            Coming soon <span>/</span> {business ? "For business" : "For accountants"}
          </p>
          <h1>
            {business ? (
              <>
                Your VAT paperwork,
                <br />
                <em>done from WhatsApp.</em>
              </>
            ) : (
              <>
                VAT prep in
                <br />
                minutes, <em>not hours.</em>
              </>
            )}
          </h1>
          <p className="lead">
            {business
              ? "You’ll be able to send a receipt photo on WhatsApp. RNWY will match it to your bank payment so your accountant has what they need."
              : "Your clients will send receipts on WhatsApp. RNWY will match them to bank transactions automatically, leaving your team a VAT file that’s ready to check."}
          </p>
          <div className="actions">
            <a className="button" href="#how-it-works">
              See how it works <ArrowDown />
            </a>
            <a className="text-link" href="#security">
              Explore security <ArrowUpRight />
            </a>
          </div>
          <p className="origin">
            <span aria-hidden="true" /> Built in Ireland, for Irish {business ? "businesses" : "practices"}.
          </p>
        </div>
        {children}
      </div>
    </section>
  );
}
