import { Hero } from "../hero";
import { Closing, Footer } from "../closing";
import { Header } from "../header";
import { Match } from "../demo/match";
import { Workflow } from "../demo/workflow";
import { Security } from "../demo/security";

export const metadata = {
  title: "RNWY for business — VAT paperwork from WhatsApp",
  description:
    "Preview how you’ll share receipts with your accountant and keep control of who sees your bank data.",
};

export default function Business() {
  return (
    <>
      <Header business />
      <main id="main">
        <Hero business>
          <Match business />
        </Hero>
        <Workflow business />
        <Security />
        <Closing business />
      </main>
      <Footer />
    </>
  );
}
