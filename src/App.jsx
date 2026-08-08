//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from './assets/vite.svg'
//import heroImg from './assets/hero.png'
import './App.css'
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Projects from "./components/Projects";
import Certificates from "./components/Certificates";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
function App() {
     return (
      <div className='bg-gray-950 text-white min-h-screen overflow-hidden'>
         
         <Navbar />
         <Hero />
         <About />
         <Skills />
         <Experience />
         <Projects />
         <Certificates />
         <Contact />
         <Footer />
      </div>
     );
}

export default App;
