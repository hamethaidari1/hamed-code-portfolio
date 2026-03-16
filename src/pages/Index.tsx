import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Services from "@/components/Services";
import Cybersecurity from "@/components/Cybersecurity";
import Blog from "@/components/Blog";
import Testimonials from "@/components/Testimonials";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import CTA from "@/components/CTA";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen bg-[#0a0f1e] text-white selection:bg-[#7C3AED]/30 selection:text-[#A78BFA] overflow-visible">
      <Navbar />
      <main className="relative z-[1]">
        <Hero />
        <Stats />
        <About />
        <Skills />
        <Services />
        <Cybersecurity />
        <Blog />
        <Testimonials />
        <Projects />
        <Contact />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
