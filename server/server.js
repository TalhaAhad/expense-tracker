import path from "node:path";
import express from "express";
import mongoose from "mongoose";
import transactionRoutes from "./routes/transactions.js";

const app = express();
const PORT = process.env.PORT || 5052;

// Request ke saath aane wale JSON data ko parhne ke qabil banata hai
app.use(express.json());

// /api/transactions se shuru hone wale sab raste routes/transactions.js sambhalega
app.use("/api/transactions", transactionRoutes);

// Online (Render par): yahi server React ki build hui website bhi dikhata hai
if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(import.meta.dirname, "..", "client", "dist")));
}

// Kisi bhi raste mein error aaye to yahan aata hai
app.use((err, req, res, next) => {
  // Ghalat data (jaise khali naam, ghalat raqam ya ghalat id): 400
  if (err.name === "ValidationError" || err.name === "CastError") {
    return res.status(400).json({ message: "Please check the details and try again" });
  }

  console.error(err);
  res.status(err.status || 500).json({ message: "Something went wrong" });
});

// Pehle database se juro, phir server chalao
try {
  await mongoose.connect(process.env.MONGO_URI);
  console.log(`MongoDB connected: ${mongoose.connection.name}`);

  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
} catch (error) {
  console.error("Could not start server:", error.message);
  process.exit(1);
}
