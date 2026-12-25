import Footer from "@/components/Footer";
import Header from "@/components/Header";
import About from "@/components/sections/About";
import Contact from "@/components/sections/Contact";
import Education from "@/components/sections/Education";
import Experience from "@/components/sections/Experience";
import Hero from "@/components/sections/Hero";
import Projects from "@/components/sections/Projects";
import Skills from "@/components/sections/Skills";

const App = () => (
  <div id="top">
    <a
      href="#main"
      className="sr-only z-50 rounded-md bg-primary px-4 py-2 text-primary-foreground focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
    >
      Skip to content
    </a>
    <Header />
    <main id="main" tabIndex={-1} className="outline-none">
      <Hero />
      <div className="margin-line relative mx-auto max-w-6xl px-5 sm:px-8">
        <About />
        <Projects />
        <Experience />
        <Skills />
        <Education />
        <Contact />
      </div>
    </main>
    <Footer />
  </div>
);

export default App;
