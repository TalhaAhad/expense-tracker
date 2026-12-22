import mongoose from "mongoose";

// Ek entry ki shakal: kharcha ya aamdani
const transactionSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true }, // jaise "Bijli ka bill"
    amount: { type: Number, required: true, min: 1 }, // raqam, kam se kam 1
    type: { type: String, required: true, enum: ["income", "expense"] }, // sirf yeh do
    category: { type: String, required: true, trim: true }, // jaise "Bills"
    date: { type: Date, required: true }, // kis din ka hai
  },
  { timestamps: true } // createdAt aur updatedAt khud lag jate hain
);

export default mongoose.model("Transaction", transactionSchema);
