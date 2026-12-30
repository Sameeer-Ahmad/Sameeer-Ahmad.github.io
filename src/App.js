import Navbar from "./components/Navbar/Navbar";
import Banner from "./components/Banner/Banner";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Skill from "./components/Skill/Skill";
import Contact from "./components/Contact/Contact";

function App() {
  return (
    <>
      <Navbar />
      <Banner />
      <main className="px-3.5 pb-7 lg:px-side lg:pb-[110px]">
        <Experience />
        <Projects />
        <Skill />
        <Contact />
      </main>
    </>
  );
}

export default App;
