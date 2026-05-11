import type { Route } from "./+types/home";

import { Header } from "~/sections/header";
import { Hero } from "~/sections/hero";
import { EmergencyBanner } from "~/sections/emergency-banner";
import { Services } from "~/sections/services";
import { WhyChooseUs } from "~/sections/why-choose-us";
import { Team } from "~/sections/team";
import { ContactPanels } from "~/sections/contact-panels";
import { Footer } from "~/sections/footer";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Clínica Veterinária Dr. Vieira Lopes" },
    { name: "description", content: "Compassionate veterinary care in Cascais since 1989. 24h emergency service, experienced team, and modern diagnostics for your pets." },
  ];
}

export default function Home() {
  return (
    <>
      <Header />
      <main id="home">
        <Hero />
        <EmergencyBanner />
        <Services />
        <WhyChooseUs />
        <Team />
        <ContactPanels />
      </main>
      <Footer />
    </>
  );
}
