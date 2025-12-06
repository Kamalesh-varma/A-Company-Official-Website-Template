const items = [
    {
      title1: "Indic Language",
      title2: "Expertise",
      icon: "/src/assets/ai1.png"
    },
    {
      title1: "Indian Context",
      title2: "Mastery",
      icon: "/src/assets/ai2.png"
    },
    {
      title1: "Bridging the Digital",
      title2: "Divide",
      icon: "/src/assets/ai3.png"
    },
    {
      title1: "Scalable and",
      title2: "Ethical AI",
      icon: "/src/assets/ai4.png"
    }
  ];
  
  function MissionCards() {
    return (
      <section className="mc-container">
  
        <h2 className="mc-heading">Empowering India with AI</h2>
  
        <div className="mc-cards">
          {items.map((it, i) => (
            <div key={i} className="mc-card-wrap">
  
              {/* BUBBLE */}
              <div className="mc-card">
                <img src={it.icon} alt="" className="mc-icon" />
              </div>
  
              {/* TITLE UNDER THE BUBBLE */}
              <div className="mc-text">
                <span>{it.title1}</span>
                <span>{it.title2}</span>
              </div>
  
            </div>
          ))}
        </div>
  
      </section>
    );
  }
  
  export default MissionCards;
  