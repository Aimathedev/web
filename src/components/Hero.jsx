import React from 'react'
import '../css/style.css'
import { Link } from 'react-router-dom'
const Hero = () => {
  return (
    <div>
      <div>
  <header>
    <div className="logo">Brand</div>
 <nav>
  <ul>
    <li><Link to="/">Home</Link></li>
    <li><Link to="/about">About</Link></li>
    <li><Link to="/join">Join us</Link></li>
    <li><Link to="/learn">Learn more</Link></li>
    <li><Link to="/service">Services</Link></li>
    <li><Link to="/contact">Contact</Link></li>
  </ul>
</nav>
  </header>

</div>

    </div>
  )
}

export default Hero
