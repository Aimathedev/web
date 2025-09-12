import React from "react";
import { BrowserRouter as Router, Routes, Route, BrowserRouter } from "react-router-dom";
import Hero from "./components/Hero";
import Cards from "./components/Cards";
import Join from "./components/Join";
import Impact from "./components/Impact";
import Contact from "./components/Contact";
import Services from "./components/Services";
import Herosection from "./components/Herosection";

const App = () => {
  return (
    <BrowserRouter>
      <Hero />
      <Routes>
        <Route path="/" element={<Herosection/>}/>
        <Route path="/about" element={<Cards/>}/>
        <Route path="/contact" element={<Contact/>}/>
        <Route path="/service" element={<Services/>}/>
        <Route path="/learn" element={<Impact/>}/>
        <Route path="/join" element={<Join/>}/>
        {/* <Route path="/" element={
          <>
          <Herosection/>
            <Cards id="about" />
            <Join id="join" />
            <Impact id="learnmore" />
            <Contact id="contact" />
            <Services id="services" />
            
          </>
        } /> */}
      </Routes>
    </BrowserRouter>
  );
};

export default App;
