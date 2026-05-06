import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <nav>
        <h1>TESTING 123</h1>
        <h2>Vishwaguru Lab</h2>
        <div>
          <Link to="/">Home</Link>
          <Link to="/tests">Book Tests</Link>
        </div>
      </nav>

      {/* ALIGNED HERO SECTION WITH IMAGE */}
      <section className="hero split-hero">
        <div className="hero-text">
          <h1>Vishwaguru Lab</h1>
          <p>Accurate Diagnostics. Trusted Care.</p>
          <Link to="/tests">
            <button>Book Test</button>
          </Link>
        </div>
        <div className="hero-image-container">
          <img 
            src="https://images.unsplash.com/photo-1581093458791-9f3c3900df4b?auto=format&fit=crop&w=800&q=80" 
            alt="Scientist working in modern lab" 
            className="hero-img"
          />
        </div>
      </section>

      {/* NEW CLINICAL SERVICES GRID */}
      <section className="services-section">
        <h2>Expert Clinical Services Grid</h2>
        
        <div className="services-grid">
          {/* Card 1 */}
          <div className="service-card">
            <img src="https://images.unsplash.com/photo-1579154204601-01588f18d121?auto=format&fit=crop&w=500&q=80" alt="Hematology" />
            <div className="service-info">
              <h3>Hematology Panels</h3>
              <p>Detailed analysis of blood cells for infection, anemia, and clotting disorders.</p>
            </div>
          </div>

          {/* Card 2 */}
          <div className="service-card">
            <img src="https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=500&q=80" alt="Genetic Testing" />
            <div className="service-info">
              <h3>Genetic & Molecular Testing</h3>
              <p>Precision sequencing for inherited traits and pathogen detection.</p>
            </div>
          </div>

          {/* Card 3 */}
          <div className="service-card">
            <img src="https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=500&q=80" alt="Metabolic Profile" />
            <div className="service-info">
              <h3>Complete Metabolic Profiles</h3>
              <p>Analyzing key organ function, electrolyte levels, and metabolic markers.</p>
            </div>
          </div>

          {/* Card 4 */}
          <div className="service-card">
            <img src="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&w=500&q=80" alt="Cardiology" />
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
          <span>Vishwaguru Lab © 2026. All rights reserved. Precision. Trust. Care.</span>
          <div className="social-icons">
            {/* Simple text representations of icons for now */}
            <span>🌐</span> <span>📱</span> <span>✉️</span>
          </div>
        </div>
      </footer>
    </>
  );
}

export default Home;