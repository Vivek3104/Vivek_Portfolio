import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Bio from "@/components/Bio";
import TechStack from "@/components/TechStack";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="relative">

      <Navbar />
      <Hero />
      <Bio />
      <TechStack />
      <Projects />
      <Footer />
    </main>
  );
}
