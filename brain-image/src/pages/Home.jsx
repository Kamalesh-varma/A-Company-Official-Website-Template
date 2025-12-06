import Hero from "../components/Hero";
import MissionCards from "../components/MissionCards";
import BlogCard from "../components/BlogCard";
import ContactBand from "../components/ContactBand";
import MissionCardComponent from "../components/MissionCardComponent";

function Home(){
    return (
      <div>
        <Hero />
        <MissionCardComponent/>
        <MissionCards/>
        <section className="container">
          <h3 style={{marginTop:28,textAlign:"center",fontWeight:800}}>Blog</h3>
          <div className="blog-grid">
            <BlogCard title={'BigBERT Telugu: A New Era for Telugu Natural Language Processing'} date={'July 5, 2025'} />
          </div>
        </section>
        <ContactBand/>
      </div>
    )
  }
  export default Home