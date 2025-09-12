import React from "react";
import "../css/services.css";  // rename your css file accordingly

const Services = () => {
  return (
    <section className="services-menu">
      <div className="menu-column">
        <h3>Services</h3>
        <p><strong>Digital</strong></p>
        <ul>
          <li>Digital Consulting & Strategy</li>
          <li>Digital Commerce</li>
          <li>Business Applications</li>
        </ul>
        <p><strong>Data & Analytics</strong></p>
        <ul>
          <li>Data Modernization</li>
          <li>Advanced Analytics</li>
          <li>Connected Intelligence</li>
          <li>Data Management</li>
          <li>Generative AI</li>
        </ul></div>
        <div className="menu-column">
        <p><strong>Cloud</strong></p>
        <ul>
          <li>Cloud Operations & Migration</li>
          <li>Cloud Applications</li>
          <li>Development & Integrations</li>
          <li>Managed Services</li>
        </ul>
        <ul>
          <li><strong>Digital Infrastructure Services</strong></li>
          <li><strong>Security</strong></li>
          <li><strong>Emerging Technologies</strong></li>
          <li><strong>Business Process Services</strong></li>
        </ul>
        </div>
      

      <div className="menu-column">
        <h3>Industries</h3>
        <ul>
          <li>Communications</li>
          <li className="highlight">Banking & Financial Services</li>
          <li>Public Sector</li>
          <li>Health</li>
          <li>Retail</li>
        </ul>
      </div>

      <div className="menu-column">
        <h3>Insights</h3>
        <ul>
          <li>Case Studies</li>
          <li>Newsroom</li>
          <li>Whitepapers / EBooks</li>
          <li>Blogs</li>
        </ul>
      </div>

      <div className="menu-column">
        <h3>Quick Links</h3>
        <ul>
          <li>Who we are</li>
          <li>Careers</li>
          <li>Our Leadership</li>
          <li>Investor Relation</li>
          <li>Financial Reports</li>
        </ul>
      </div>
    </section>
  );
};

export default Services;
