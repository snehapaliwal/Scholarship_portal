import React from "react";
import "../styles/About.css";

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="overlay"></div>
        <div className="hero-content">
          <h1>INDIA'S TRUSTED SCHOLARSHIP PLATFORM</h1>
          <p>Connecting Scholarship Seekers with Scholarship Providers</p>
        </div>
      </section>

      {/* About Description */}
      <section className="about-section">
        <h2>
          ABOUT <span>SCHOLARHUB</span>
        </h2>
        <p>
          A significant portion of India's talented students face challenges in
          accessing quality education due to financial constraints and lack of
          awareness about scholarship opportunities. ScholarHub aims to change
          that narrative.
        </p>
        <p>
          Since its inception, ScholarHub has been committed to bridging the gap
          between scholarship providers and deserving students. By curating and
          organizing verified scholarships across multiple domains, we empower
          learners to focus on their education without financial stress.
        </p>
        <p>
          Backed by our intelligent search engine and an ever-growing network of
          partners, we help thousands of students each year discover and apply
          for scholarships that truly match their goals and potential.
        </p>
      </section>
    </div>
  );
};

export default About;
