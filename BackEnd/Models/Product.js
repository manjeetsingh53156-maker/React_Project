import { response } from "express";
import mongoose from "mongoose";
import DepartmentModel from "./Department.js";

const ProductSchema = mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  images: {
    type: [String],
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  prise: {
    type: Number,
    required: true,
  },
  qty: {
    type: Number,
    required: true,
  },
  active: {
    type: Boolean,
    default: true,
  },
  department: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "department",
    required: true,
  },
});
{
  timestamps: true;
}
const ProductModel = mongoose.model("product", ProductSchema);
export default ProductModel;
