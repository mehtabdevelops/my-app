import { Schema, models, model } from "mongoose";

const ProductSchema = new Schema(
  {
    name: { type: String, required: true },
    category: { type: String, enum: ["phones", "laptops", "accessories"], required: true },
    price: { type: Number, required: true },
    stock: { type: Number, default: 0 },
    releaseDate: { type: Date },
    specifications: { type: Object, default: {} },
    imageUrl: { type: String },
  },
  { timestamps: true }
);

export default models.Product || model("Product", ProductSchema);