import Header from './components/Header';
import Hero from './components/Hero';
import Glance from './components/Glance';
import Marquee from './components/Marquee';
import Services from './components/Services';
import Projects from './components/Projects';
import Approach from './components/Approach';
import Experience from './components/Experience';
import Skills from './components/Skills';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <>
      <a className="skip-link" href="#glance">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <Glance />
        <Marquee />
        <Services />
        <Projects />
        <Approach />
        <Experience />
        <Skills />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
