require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');

const Envelope = require("./models/Envelope");
const CarbonIndex = require("./models/CarbonIndex");

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());

mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("MongoDB connection error:", err));

app.get("/", (req, res) => {
  res.send("API is running...");
});

app.get("/carbonIndexes", async (req, res) => {
  try {
    const data = await CarbonIndex.find();
    console.log("alll the fetyched dates", data);
    res.status(200).json({ success: true, data });
  } catch (e) {
    console.log(e);
  }
});

app.post("/carbonIndexes", async (req, res) => {
  try {
    const { date, carbonIndex } = req.params;
    console.log(date, carbonIndex);

    const savedCarbon = await CarbonIndex.create({ date, carbonIndex });
    res.status(200).json({ success: true, savedCarbon });
  } catch (e) {
    console.log(e);
  }
});



// app.post("/envelope", async (req, res) => {
//   try {
//     const { title, balance } = req.body;

//     if (!title) {
//       return res
//         .status(400)
//         .json({ success: false, message: "Title is required" });
//     }

//     const envelopeData = await Envelope.create({ title, balance });
//     console.log("POST /envelope - Success:", envelopeData);
//     res.status(201).json({ success: true, data: envelopeData });
//   } catch (error) {
//     console.error("POST /envelope - Error:", error);
//     res.status(500).json({ success: false, error: error.message || error });
//   }
// });

// app.get("/envelope", async (req, res) => {
//   try {
//     const envelopes = await Envelope.find();
//     res.status(200).json({ success: true, data: envelopes });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, error });
//   }
// });

// app.put("/envelope/:envelopeId", async (req, res) => {
//   const { envelopeId } = req.params;
//   const { title, balance } = req.body;
//   try {
//     const updatedEnvelope = await Envelope.findByIdAndUpdate(
//       envelopeId,
//       { title, balance },
//       { new: true, runValidators: true }
//     );
//     if (!updatedEnvelope) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Envelope not found" });
//     }
//     res.status(200).json({ success: true, data: updatedEnvelope });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, error });
//   }
// });

// app.get("/envelope/:envelopeId", async (req, res) => {
//   const { envelopeId } = req.params;
//   try {
//     const envelopeData = await Envelope.findById(envelopeId);
//     if (!envelopeData) {
//       return res
//         .status(404)
//         .json({ success: false, message: "Envelope not found" });
//     }
//     res.status(200).json({ success: true, data: envelopeData });
//   } catch (error) {
//     console.error(error);
//     res.status(500).json({ success: false, error });
//   }
// });

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
