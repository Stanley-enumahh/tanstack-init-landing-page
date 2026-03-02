import Navbar from "../app/components/navbar";
import Hero from "../app/components/hero";
import HowItWorks from "../app/components/howItWorks";
import WhatGetsCreated from "../app/components/whatGetsCreated";
import Footer from "../app/components/footer";

export default function Home() {
  return (
    <main className="bg-white text-neutral-900 font-sans">
      <Navbar />
      <Hero />
      <HowItWorks />
      <WhatGetsCreated />
      <Footer />
    </main>
  );
}
