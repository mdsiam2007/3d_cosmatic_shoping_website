import Chrome from "@/components/Chrome";
import Hero from "@/components/Hero";
import Showcase from "@/components/Showcase";
import Sections from "@/components/Sections";
import Footer from "@/components/Footer";
import Overlays from "@/components/Overlays";
import ClientEffects from "@/components/ClientEffects";

export default function Page() {
  return (
    <>
      <Chrome />
      <main id="top">
        <Hero />
        <Showcase />
        <Sections />
      </main>
      <Footer />
      <Overlays />
      <ClientEffects />
    </>
  );
}
