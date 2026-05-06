const express = require("express");
const router = express.Router();
const Test = require("../models/Test");

// GET all tests
router.get("/", async (req, res) => {
  const data = await Test.find();
  res.json(data);
});

// ADD test (manual API)
router.post("/", async (req, res) => {
  const test = new Test(req.body);
  const saved = await test.save();
  res.json(saved);
});

// ✅ ADD THIS (TEMPORARY)
router.get("/seed", async (req, res) => {
  await Test.deleteMany(); // optional: clears old data

  await Test.insertMany([
    { name: "CBC Test", price: 300 },
    { name: "WBC Test", price: 250 },
    { name: "Hemoglobin", price: 150 },
    { name: "Blood Sugar (Fasting)", price: 120 },
    { name: "Blood Sugar (PP)", price: 120 },
    { name: "Thyroid Profile", price: 500 },
    { name: "Liver Function Test", price: 600 },
    { name: "Kidney Function Test", price: 600 },
    { name: "Lipid Profile", price: 700 },
    { name: "Urine Routine", price: 150 },

    { name: "Vitamin D", price: 1200 },
    { name: "Vitamin B12", price: 900 },
    { name: "Calcium Test", price: 400 },
    { name: "Iron Test", price: 350 },
    { name: "Uric Acid", price: 200 },
    { name: "Electrolytes", price: 450 },
    { name: "CRP Test", price: 550 },
    { name: "ESR Test", price: 200 },
    { name: "Platelet Count", price: 180 },
    { name: "Dengue Test", price: 800 },

    { name: "Malaria Test", price: 600 },
    { name: "HIV Test", price: 900 },
    { name: "HBsAg Test", price: 700 },
    { name: "Hepatitis C", price: 750 },
    { name: "COVID RT-PCR", price: 1200 },
    { name: "X-Ray Chest", price: 500 },
    { name: "ECG", price: 300 },
    { name: "2D Echo", price: 1500 },
    { name: "Ultrasound Abdomen", price: 1000 },
    { name: "CT Scan", price: 3000 },

    { name: "MRI Scan", price: 5000 },
    { name: "Blood Group", price: 100 },
    { name: "Coagulation Profile", price: 650 },
    { name: "Amylase Test", price: 400 },
    { name: "Lipase Test", price: 450 },
    { name: "Prolactin Test", price: 600 },
    { name: "Testosterone", price: 800 },
    { name: "Progesterone", price: 700 },
    { name: "FSH Test", price: 750 },
    { name: "LH Test", price: 750 },

    { name: "Allergy Panel", price: 2000 },
    { name: "Food Intolerance Test", price: 2500 },
    { name: "Stool Routine", price: 150 },
    { name: "Stool Culture", price: 500 },
    { name: "Urine Culture", price: 500 },
    { name: "Semen Analysis", price: 800 },
    { name: "Pap Smear", price: 600 },
    { name: "Biopsy", price: 2000 },
    { name: "Tumor Marker", price: 1500 },
    { name: "D-Dimer Test", price: 900 }
  ]);

  res.send("50 Tests Inserted ✅");
});
module.exports = router;