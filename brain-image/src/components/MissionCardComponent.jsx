import React from "react";
import bird from "/src/assets/about-new2.png";
import ring from "/src/assets/about-shape-1.png";

export default function Mission() {
  return (
    <section className="mission-section">
      <div className="mission-container">

        {/* LEFT SIDE: Ring + Bird */}
        <div className="mission-left">
          <div className="mission-ring-wrapper">
            <img src={ring} alt="Mission Ring" className="mission-ring-img" />
            <img src={bird} alt="Hummingbird" className="mission-bird-img" />
          </div>
        </div>

        {/* RIGHT SIDE: Text */}
        <div className="mission-right">
          <h2 className="mission-title">Mission</h2>

          <p className="mission-text">
            Our mission is to develop world class AI models and products for India.
            Our team believes that safe and accessible AI has the potential to 
            improve the lives of billions of Indians. We are fiercely committed to 
            developing open, portable and customizable AI products without 
            sacrificing interpretability. We are a collaborative team of business 
            leaders, researchers and engineers, bringing a wealth of expertise 
            from many different domains.
          </p>
        </div>

      </div>
    </section>
  );
}
