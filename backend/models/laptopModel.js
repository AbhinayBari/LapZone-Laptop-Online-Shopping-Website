import mongoose from "mongoose";

const laptopSchema = new mongoose.Schema(
    {
    name:{
        type: String,
        required: true,
    },
    brand:{
        type: String,
        required: true,
    },
    price:{
        type: Number,
        required: true,
    },
    image:{
        type: String,
        required: true,
    },
      description: {
      type: String,
    },
    processor: {
      type: String,
    },
    ram: {
      type: String,
    },
    storage: {
      type: String,
    },
  },
  { timestamps: true }
);

const Laptop = mongoose.model("Laptop", laptopSchema);

export default Laptop;



