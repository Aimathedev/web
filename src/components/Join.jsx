import React from "react";
import '../css/style.css';
import third_video from '../assets/join.mp4'

const Join = () => {
  return (
    <section className="join">
      <video  muted loop autoPlay>
        <source src={third_video} type="video/mp4" />
      </video>
      <div className="overlay"></div>
      <div className="content2">
        <h1>Your Next Starts Right Here.</h1>
        <button className="btn">join us</button>
      </div>
    </section>
  );
};

export default Join;
