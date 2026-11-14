// page.tsx — server shell. Sections compose; each animated piece is a
// "use client" island. No global state, no context, no providers.

import { Navbar } from "@/components/nav/navbar";
import { Hero } from "@/components/hero/hero";
import { WorkSection } from "@/components/work/work-section";
import { StackSection } from "@/components/stack/stack-section";
import { CredentialsSection } from "@/components/certificates/certificates-section";
import { About } from "@/components/about/about";
import { Contact } from "@/components/contact/contact";
import { Footer } from "@/components/contact/footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main id="main">
        <Hero />
        <WorkSection />
        <StackSection />
        <CredentialsSection />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
