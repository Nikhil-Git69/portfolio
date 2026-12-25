import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Certifications from './components/Certifications';
import Contact from './components/Contact';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Projects />
        <Certifications />
        <Contact />
      </main>
      <footer className="footer">
        <div className="container footer-inner">
          <p>&copy; {new Date().getFullYear()} Nikhil Nagarkoti</p>
          <a href="#hero" className="footer-top">Back to top</a>
        </div>
      </footer>
    </>
  );
}

export default App;
