import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import SocialProof from "@/components/SocialProof";
import About from "@/components/About";
import Benefits from "@/components/Benefits";
import Events from "@/components/Events";
import JoinCTA from "@/components/JoinCTA";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <SocialProof />
        <About />
        <Benefits />
        <Events />
        <JoinCTA />
      </main>
      <Footer />
    </>
  );
}
