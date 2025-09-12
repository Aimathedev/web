import React from "react";
import first_video from '../assets/video2.mp4'
import second_video from '../assets/video.mp4'
import Cards from "./Cards";
import Join from "./Join";
import Impact from "./Impact";
import Contact from "./Contact";
import Services from "./Services";

function Herosection() {
  return (
    <>
  
    <section className="hero">
      {/* <input type="radio" name="slider" id="slide1" checked />
    <input type="radio" name="slider" id="slide2" /> */}

      <div className="slides">
        <div className="slide s1">
          <video autoPlay muted loop>
            <source src={first_video} type="video/mp4" />
          </video>
          <div className="overlay"></div>
          <div className="content">
            <h1>
              We <br />
              reimagine <br />
              Tomorrow
            </h1>
            <p>
              Diving growth and molding the future through transformative change
            </p>
            <a href="#" className="btn">
              Get in touch
            </a>
          </div>
        </div>

        <div className="slide s2">
          <video autoPlay muted loop>
            <source src={second_video} type="video/mp4" />
          </video>
          <div className="overlay"></div>
          <div className="content">
            <h1>
              AI that dares <br />
              to disrupt
            </h1>
            <p>
              Hyper-Personalization at the pace <br />
              of your thoughts
            </p>
            <a href="#" className="btn">
              Learn More
            </a>
          </div>
        </div>
      </div>
    </section>
    <Cards/>
    <Join/>
    <Impact/>
    <Contact/>
    <Services/>
      </>
  );
}

export default Herosection;
