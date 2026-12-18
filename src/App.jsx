import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-gray-50 text-gray-800">
      <Navbar />
      <Hero />

      <main className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-12 gap-8">
        <Skills />
        <Projects />
      </main>

      <Footer />
    </div>
  );
}

export default App;
