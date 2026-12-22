import { ArrowDown } from "lucide-react";

const comparison = [
  ["Examples", "Sage, Xero, Big Red Cloud", "Dext, AutoEntry", "RNWY"],
  ["Main job", "Keep the full set of books", "Turn receipts into data", "Prepare VAT records for review"],
  ["Receipt collection", "App, email or upload", "App, email or upload. Some support WhatsApp", "WhatsApp"],
  ["Bank transactions", "Bank feeds", "Varies by product", "Read-only connection via a licensed provider"],
  ["Receipt trail", "Where attached", "For captured items", "Alongside the bank payment"],
  [
    "VAT3",
    "Prepare the return",
    "Pass data to the accounting software",
    "Prepare records, with filing planned later",
  ],
  ["Full accounts and invoicing", "Yes", "No", "Keep your current software"],
];
const plans = [
  ["Starter", "Up to 50", "300", "Sole practitioners and small practices"],
  ["Core", "51 to 200", "1,200", "Growing practices"],
  ["Scale", "201 to 500", "3,000", "Practices with several partners"],
  ["Enterprise", "More than 500", "By agreement", "Large or multi-office firms"],
];

export function Comparison() {
  return (
    <section className="wrap block">
      <div className="pair">
        <div>
          <p className="kicker">Your existing software</p>
          <h2>
            Keep the tools you use. <em>Lose the chasing.</em>
          </h2>
        </div>
        <p>
          Already using Sage, Xero or Big Red Cloud? RNWY will collect, match and check your clients’ records
          before they go into the software you already use.
        </p>
      </div>
      <details className="comparison">
        <summary>Compare RNWY with accounting software and receipt apps</summary>
        <div role="region" aria-label="Software comparison" className="table-scroll" tabIndex={0}>
          <table>
            <thead>
              <tr>
                {["Feature", "Accounting software", "Receipt apps", "RNWY · planned"].map((label) => (
                  <th key={label} scope="col">
                    {label}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {comparison.map(([name, ...cells]) => (
                <tr key={name}>
                  <th scope="row">{name}</th>
                  {cells.map((value) => (
                    <td key={value}>{value}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="fine">Indicative comparison, December 2026. Features vary by provider and plan.</p>
      </details>
      <div className="pair pledge" id="commitments">
        <h3>Your clients stay your clients</h3>
        <p>
          We’ll provide software and leave accounting and tax advice to you. You’ll decide which clients to
          invite. We won’t market to them without your agreement.
        </p>
      </div>
    </section>
  );
}

export function Plans() {
  return (
    <section id="plans" className="wrap block">
      <div className="pair">
        <div>
          <p className="kicker">Proposed plans</p>
          <h2>
            One plan for <em>your whole team.</em>
          </h2>
        </div>
        <p>
          We’re planning a monthly fee based on the number of VAT clients you look after. Your whole team will
          be able to use RNWY. Pricing is coming soon.
        </p>
      </div>
      <table className="plans">
        <thead>
          <tr>
            <th>Plan</th>
            <th>VAT clients</th>
            <th>Filings per year</th>
            <th>Best for</th>
          </tr>
        </thead>
        <tbody>
          {plans.map(([name, clients, filings, who]) => (
            <tr key={name}>
              <th scope="row">{name}</th>
              <td>{clients}</td>
              <td>{filings}</td>
              <td>{who}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="fine">
        Allowances will start when VAT3 filing becomes available. The first three plans assume six returns a
        year per client up to each plan’s limit.
      </p>
      <details>
        <summary>How will billing work?</summary>
        <p>
          We’re planning a small charge for each extra filing and a monthly amount for each client who
          connects their bank and WhatsApp. You’ll decide which clients to connect and can move up a plan as
          you grow.
        </p>
      </details>
      <details>
        <summary>What’s on the roadmap?</summary>
        <p>
          We’re starting with collecting, matching, reviewing and exporting records. We plan to add VAT3
          preparation and submission through ROS with your sign-off. Later plans include annual RTD, VIES and
          Intrastat returns and e-invoicing through Peppol.
        </p>
      </details>
      <a className="text-link" href="#launch">
        Early Access Programme <ArrowDown />
      </a>
    </section>
  );
}
