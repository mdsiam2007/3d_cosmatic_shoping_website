import Chrome from "@/components/Chrome";
import Acts from "@/components/Acts";
import { CommerceA, CommerceB, CommerceC } from "@/components/Sections";
import Footer from "@/components/Footer";
import Overlays from "@/components/Overlays";
import ClientEffects from "@/components/ClientEffects";

// V2 "Four films, one store": 4 full-screen cinematic acts with small
// commerce sections between them. Old hero/showcase design discarded.
export default function Page() {
  return (
    <>
      <Chrome />
      <main id="top">
        <Acts part={1} />
        <CommerceA />
        <div className="marquee-zone" aria-hidden="true">
          <span className="eyebrow">The brands you love</span>
          <div className="mq" id="mq1"><div className="mq-track"></div></div>
          <div className="mq row2" id="mq2"><div className="mq-track"></div></div>
        </div>
        <Acts part={2} />
        <CommerceB />
        <Acts part={3} />
        <CommerceC />
        <Acts part={4} />
      </main>
      <Footer />
      <Overlays />
      <ClientEffects />
    </>
  );
}
