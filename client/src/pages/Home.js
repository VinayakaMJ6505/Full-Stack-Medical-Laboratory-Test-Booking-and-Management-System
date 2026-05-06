import { Link } from "react-router-dom";
import heroImage from '../styles/hero-bg.jpg';
import logoImage from '../styles/logo.jpg';
function Home() {
  return (
    <>
      <nav>
        <div className="brand-container">
          <img src={logoImage} alt="Vishwaguru Logo" className="nav-logo" />
          <h2>Vishwaguru Hi-Tech Medical Laboratory</h2>
        </div>

        <div>
          <Link to="/">Home</Link>
          <Link to="/tests">Book Tests</Link>
        </div>
      </nav>

      {/* ALIGNED HERO SECTION WITH BETTER IMAGE */}
      <section className="hero split-hero">
        <div className="hero-text">
          <h1>Vishwaguru Hi-Tech Medical Laboratory</h1>
          <p>Accurate Diagnostics. Trusted Care.</p>
          <Link to="/tests">
            <button>Book Test</button>
          </Link>
        </div>
        <div className="hero-image-container">
          <img 
            src={heroImage} 
            alt="Scientist working in a modern clinical laboratory" 
            className="hero-img"
          />
        </div>
      </section>

      {/* NEW CLINICAL SERVICES GRID */}
      <section className="services-section">
        <h2>Expert Clinical Services Grid</h2>
        
        <div className="services-grid">
          {/* Card 1 - Hematology */}
          <div className="service-card">
            <img src="https://images.pexels.com/photos/3786215/pexels-photo-3786215.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Blood vials for Hematology" />
            <div className="service-info">
              <h3>Hematology Panels</h3>
              <p>Detailed analysis of blood cells for infection, anemia, and clotting disorders.</p>
            </div>
          </div>

          {/* Card 2 - Genetic Testing */}
          <div className="service-card">
            <img src="https://images.pexels.com/photos/3938023/pexels-photo-3938023.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Genetic Testing Lab" />
            <div className="service-info">
              <h3>Genetic & Molecular Testing</h3>
              <p>Precision sequencing for inherited traits and pathogen detection.</p>
            </div>
          </div>

          {/* Card 3 - Metabolic Profile */}
          <div className="service-card">
            <img src="https://images.pexels.com/photos/2280571/pexels-photo-2280571.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Metabolic Profile Equipment" />
            <div className="service-info">
              <h3>Complete Metabolic Profiles</h3>
              <p>Analyzing key organ function, electrolyte levels, and metabolic markers.</p>
            </div>
          </div>

          {/* Card 4 - Cardiology */}
          <div className="service-card">
            <img src="https://images.pexels.com/photos/4386466/pexels-photo-4386466.jpeg?auto=compress&cs=tinysrgb&w=500" alt="Cardiology Diagnostics" />
            <div className="service-info">
              <h3>Cardiology Diagnostics</h3>
              <p>In-depth cardiovascular health and function assessments for proactive care.</p>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer>
        <div className="footer-content">
          <span>Vishwaguru Hi-Tech Medical Laboratory © 2026 . Precision. Trust. Care.</span>
          <div className="social-icons">
            <span>🌐</span> <span>📱</span> <span>✉️</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Home;