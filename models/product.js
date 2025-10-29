import mongoose from "mongoose";

// Define Product schema
const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Name is required"], trim: true, minlength: 1 },
    description: { type: String, trim: true },
    price: { type: Number, required: [true, "Price is required"], min: [0, "Price cannot be negative"] },
    quantity: { type: Number, required: [true, "Quantity is required"], min: [0, "Quantity cannot be negative"] },
    totalStockValue: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Middleware to calculate totalStockValue automatically
productSchema.pre("save", function (next) {
  this.totalStockValue = this.price * this.quantity;
  next();
});

const Product = mongoose.model("Product", productSchema);

export default Product;
