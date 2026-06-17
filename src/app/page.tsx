import ScrollAnimations from "@/components/ScrollAnimations";
import GridBackground from "@/components/GridBackground";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import Writing from "@/components/Blog";
import Currently from "@/components/Currently";
import Education from "@/components/Education";
import Volunteer from "@/components/Volunteer";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <GridBackground />
      <ScrollAnimations />

      <Navbar />
      <main>
        <Hero />
        <About />
        <Currently />
        <Experience />
        <Projects />
        <Writing />
        <Education />
        <Volunteer />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
