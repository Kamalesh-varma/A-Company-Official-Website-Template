import heroPeacock from "../assets/peacock-mobile.png"; // adjust filename if needed

export default function Hero() {
  return (
    <section className="hero">
      <div className="container hero-grid">

        <div className="hero-left">
          <h1>
            Creating Safe and Accessible AI Products and Services
          </h1>

          <p>
            End to End Generative AI to empower a billion aspirations.  
            We build custom AI models and innovative products for India.
          </p>
        </div>

        <div className="hero-right">
          <img src={heroPeacock} alt="Peacock illustration" />
        </div>

      </div>
    </section>
  );
}
