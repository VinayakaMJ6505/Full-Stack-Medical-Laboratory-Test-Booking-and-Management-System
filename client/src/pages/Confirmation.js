import { useLocation, Link } from "react-router-dom";
import logoImage from '../styles/logo.jpg';
function Confirmation() {
  const { state } = useLocation();

  if (!state) {
    return (
      <div className="container">
        <h2>No booking data found</h2>
        <p>It looks like you haven't booked any tests yet.</p>
        <Link to="/tests"><button>Book a Test</button></Link>
      </div>
    );
  }

  return (
    <>
      <nav>
        <div className="brand-container">
          <img src={logoImage} alt="Vishwaguru Logo" className="nav-logo" />
          <h2>Vishwaguru Hi-Tech Medical Laboratory</h2>
        </div>
      </nav>

      <div className="container">
        <h1 style={{ color: "var(--teal-accent)", marginBottom: "10px" }}>✅ Booking Confirmed</h1>
        <p style={{ color: "var(--text-muted)", marginBottom: "30px" }}>
          Thank you for choosing Vishwaguru Lab. Your appointment details are below.
        </p>

        <div className="card" style={{ maxWidth: "500px", margin: "0 auto", cursor: "default" }}>
          
          <div className="confirmation-details">
            <h3 style={{ marginTop: 0 }}>Patient Information</h3>
            <p><strong>Name:</strong> {state.name}</p>
            <p><strong>Age:</strong> {state.age}</p>
            <p><strong>Gender:</strong> {state.gender}</p>
          </div>

          <h3>Tests Selected</h3>
          <ul id="cTests">
            {state.tests.map((t, i) => (
              <li key={i}>{t.name} <span style={{ float: 'right', fontWeight: 'bold' }}>₹{t.price}</span></li>
            ))}
          </ul>

          <div style={{ textAlign: "center" }}>
            <h3 id="cTotal">Total to Pay: ₹{state.total}</h3>
          </div>
        </div>

        <div style={{ marginTop: "40px" }}>
          <Link to="/">
            <button>Return to Home</button>
          </Link>
        </div>
      </div>
    </>
  );
}

export default Confirmation;