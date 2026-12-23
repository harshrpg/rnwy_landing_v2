import { Comparison, Plans } from "./practice";
import { Savings } from "./demo/savings";
import { Closing, Footer } from "./closing";
import { Header } from "./header";
import { Hero } from "./hero";
import { Match } from "./demo/match";
import { Workflow } from "./demo/workflow";
import { Security } from "./demo/security";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <Hero>
          <Match filing />
        </Hero>
        <Workflow />
        <Savings />
        <Comparison />
        <Security />
        <Plans />
        <Closing />
      </main>
      <Footer />
    </>
  );
}
