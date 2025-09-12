import React from "react";
import "../css/impact.css"; 
import first_img from '../assets/img11.jpeg'
import second_img from '../assets/img12.jpeg'
import third_img from '../assets/design/img1.jpeg'
import fourth_img from '../assets/design/img2.jpeg'
import fifth_img from '../assets/design/img3.jpeg'
import sixth_img from '../assets/design/img4.jpeg'
import seventh_img from '../assets/design/img5.jpeg'
import eighth_img from '../assets/design/img6.jpeg'
import nine_img from '../assets/design/img7.jpeg'
import ten_img from '../assets/design/img8.jpeg'
import eleven_img from '../assets/design/img9.jpeg'
import twelve_img from '../assets/design/img10.jpeg'


export default function Impact() {
  return (
    <section className="impact-section">
      <div className="impact-container">
        <div className="impact-left">
          <h2>
            Translating technology <br /> into a positive impact
          </h2>
          <p>
            Our approach allows us to deliver exceptional experiences that drive
            growth and success for all stakeholders. Let’s rise to new heights
            with the power of digital transformation.
          </p>
          <a href="#" className="learn-more">
            LEARN MORE 
          </a>
        </div>

        
        <div className="impact-right">
          <div className="stat-box">
            <h3>48+</h3>
            <p>Years of continual excellence</p>
          </div>
          <div className="stat-box">
            <h3>7700+</h3>
            <p>Change makers driving revolution</p>
          </div>
          <div className="stat-box">
            <h3>16+</h3>
            <p>Countries with our presence and clientele</p>
          </div>
          <div className="stat-box">
            <h3>300+</h3>
            <p>Active clients across the globe</p>
          </div>
        </div>
      </div>

      
      <div className="partner-section">
        <p>
          We rethink business growth for you through our collective experience
          with strategic partner ecosystem.
        </p>

       <div className="logo-slider">
  <div className="logo-track">
    <div className="partner-logos">
      <img src={first_img} alt="Formpipe" />
      <img src={second_img} alt="Formpipe" />
      <img src={third_img} alt="Formpipe" />
      <img src={fourth_img} alt="Formpipe" />
      <img src={fifth_img} alt="Formpipe" />
      <img src={sixth_img} alt="Formpipe" />
      <img src={seventh_img} alt="Formpipe" />
      <img src={eighth_img} alt="Formpipe" />
      <img src={nine_img} alt="Formpipe" />
      <img src={ten_img} alt="Formpipe" />
      <img src={eleven_img} alt="Formpipe" />
      <img src={twelve_img} alt="Formpipe" />

      
      <img src={first_img} alt="Formpipe" />
      <img src={second_img} alt="Formpipe" />
      <img src={third_img} alt="Formpipe" />
      <img src={fourth_img} alt="Formpipe" />
      <img src={fifth_img} alt="Formpipe" />
      <img src={sixth_img} alt="Formpipe" />
      <img src={seventh_img} alt="Formpipe" />
      <img src={eighth_img} alt="Formpipe" />
      <img src={nine_img} alt="Formpipe" />
      <img src={ten_img} alt="Formpipe" />
      <img src={eleven_img} alt="Formpipe" />
      <img src={twelve_img} alt="Formpipe" />
    </div>
  </div>
</div>

      </div>
    </section>
  );
}
