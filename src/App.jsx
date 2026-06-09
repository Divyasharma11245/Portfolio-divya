import Home from './Home-page/Home.jsx'
import About from './About-page/About.jsx';
import Skills from "./Skills-page/Skills.jsx"
import Contact from "./Contact-page/Contact.jsx";
import Projects from "./Projects-page/Projects.jsx"
import Navbar from "./Home-page/Navbar.jsx"

function App() {

  return (
    <>
      <section id="home"><Home/></section>
      <section id="about"><About/></section>
      <section id="skills"><Skills/></section>
      <section id="projects"><Projects/></section>
      <section id="contact"><Contact/></section>
      
      
    </>
  )
}

export default App
