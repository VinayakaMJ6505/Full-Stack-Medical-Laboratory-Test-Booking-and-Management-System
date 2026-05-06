import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import logoImage from '../styles/logo.jpg';
function Tests() {
  const [tests, setTests] = useState([]);
  const [selected, setSelected] = useState([]);
  const [total, setTotal] = useState(0);

  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");

  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get("http://localhost:5000/tests")
      .then((res) => setTests(res.data))
      .catch((err) => console.log(err));
  }, []);

  const handleSelect = (test) => {
    let updated;
    if (selected.includes(test)) {
      updated = selected.filter((t) => t !== test);
    } else {
      updated = [...selected, test];
    }
    setSelected(updated);
    setTotal(updated.reduce((sum, t) => sum + t.price, 0));
  };

  const handleSubmit = () => {
    if (!name || !age || !gender) {
      alert("Please fill in all patient details.");
      return;
    }
    if (selected.length === 0) {
      alert("Please select at least one laboratory test.");
      return;
    }

    axios
      .post("http://localhost:5000/bookings", {
        name,
        age,
        gender,
        tests: selected.map((t) => t.name),
      })
      .then(() => {
        navigate("/confirmation", {
          state: { name, age, gender, tests: selected, total },
        });
      })
      .catch(() => alert("Booking failed. Please try again."));
  };

  return (
    <>
      <nav>
        <div className="brand-container">
          <img src={logoImage} alt="Vishwaguru Logo" className="nav-logo" />
          <h2>Vishwaguru Hi-Tech Medical Laboratory</h2>
        </div>
        <div className="nav-links">
          <a href="/">Home</a>
        </div>
      </nav>

      <div className="container">
        <h2>Patient Details</h2>

        <form onSubmit={(e) => e.preventDefault()}>
          <div className="input-group">
            <input
              type="text"
              placeholder="Full Patient Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
            <input
              type="number"
              placeholder="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
            />
          </div>

          <h3 style={{ fontSize: "16px", marginTop: "20px" }}>Select Gender</h3>
          <div className="gender-group">
            <label>
              <input
                type="radio"
                name="gender"
                value="Male"
                checked={gender === "Male"}
                onChange={(e) => setGender(e.target.value)}
              />
              Male
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Female"
                checked={gender === "Female"}
                onChange={(e) => setGender(e.target.value)}
              />
              Female
            </label>
            <label>
              <input
                type="radio"
                name="gender"
                value="Other"
                checked={gender === "Other"}
                onChange={(e) => setGender(e.target.value)}
              />
              Other
            </label>
          </div>
        </form>

        <h2 style={{ marginTop: "40px" }}>Available Tests</h2>
        
        <div className="grid">
          {tests.map((t, i) => (
            <div className="card" key={i} onClick={() => handleSelect(t)}>
              <label onClick={(e) => e.stopPropagation()}>
                <input
                  type="checkbox"
                  checked={selected.includes(t)}
                  onChange={() => handleSelect(t)}
                />
                {t.name}
              </label>
              <p>₹{t.price}</p>
            </div>
          ))}
        </div>

        {total > 0 && <h3 id="total">Total Estimate: ₹{total}</h3>}
        <br />
        <button onClick={handleSubmit}>Confirm Booking</button>
      </div>
    </>
  );
}

export default Tests;