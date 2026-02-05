import path from "path";
import ProductModel from "../Models/Product.js";
import fs from "fs";
import { ref } from "process";
import { populate } from "dotenv";

export const createProduct = async (req, res) => {
  try {
    //multipal image save karna ka liya
    let images = req?.files?.map((item) => {
      return item.filename;
    });
    const proData = await ProductModel.create({
      name: req.body.name,
      description: req.body.description,
      qty: req.body.qty,
      prise: req.body.prise,
      images: images,
      department: req.body.departmentId,
    });
    if (proData) res.status(200).send({ message: "Product Created!!!" });
    else res.status(400).send({ message: "Product Is NOt Created!!!" });
  } catch (error) {
    console.log("Fail To Submit Data!!!");
  }
};
export const UpdateProduct = async (req, res) => {
  try {
    const proData = await ProductModel.findById(req.body.id);
    if (!proData) {
      return res.status(404).send({ message: "Product Not Found!!!" });
    }
    //old Image
    let images = proData.images || [];
    //Delete Single image
    if (req.body.deleteIndex !== undefined) {
      const index = Number(req.body.deleteIndex);
      const oldImagePath = path.join("ProductImage", images[index]);
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
      images.splice(index, 1);
      proData.images = images;
      await proData.save();
      return res.status(200).send({ message: "Image Deleted !!!" });
    }
    //Update Without Image
    if (req.files || files.length === 0) {
      proData.name = req.body.name;
      proData.description = req.body.description;
      proData.prise = req.body.prise;
      proData.qty = req.body.qty;
      await proData.save();
      return res.status(200).send({ message: "Update Without Images!!!" });
    }
    //Add More Images
    if (req.body.append === "true") {
      const newImages = req.files.map((f) => f.filename);
      proData.images = [...images, ...newImages];
      proData.name = req.body.name;
      proData.description = req.body.description;
      proData.prise = req.body.prise;
      proData.qty = req.body.qty;
      await proData.save();
      return res.status(200).send({ message: "Images Add Successfully" });
    }
  } catch (error) {
    console.log("Fail To Submit Data!!!");
  }
};
export const GetProductDetails = async (req, res) => {
  try {
    const proData = await ProductModel.findOne({ _id: req.query.id }).populate({
      path: "department",
      populate: [{ path: "university" }],
    });
    res.status(200).send({ proData });
  } catch (error) {
    console.log("Fail To Submit Data !!!");
  }
};
export const DeleteProduct = async (req, res) => {
  try {
    const product = await ProductModel.findByIdAndDelete({ _id: req.body.id });

    if (!product) {
      return res.status(404).send({ message: "Product Not Found!!!" });
    }
    // Multiple Images Delete
    if (Array.isArray(product.images) && product.images.length > 0) {
      product.images.forEach((img) => {
        const imgPath = path.join("ProductImage", img);
        if (fs.existsSync(imgPath)) {
          fs.unlinkSync(imgPath);
        }
      });
    }
    return res.status(200).send({
      message: "Product & All Images Deleted Successfully!!!",
    });
  } catch (error) {
    console.error(error);
    return res.status(500).send({
      message: "Server Error While Deleting Product",
    });
  }
};
export const GetProductByDepartment = async (req, res) => {
  try {
    const proData = await ProductModel.find({
      department: req.query.departmentId,
    }).populate({ path: "department", populate: [{ path: "university" }] });
    res.status(200).send({ proData });
  } catch (error) {
    console.log("Fail To Submit Data!!!");
  }
};
export const UpdateProductQty = async (req, res) => {
  try {
    const id = req.body.id;
    const qty = req.body.qty;
    if (!id || !qty) {
      return res.status(400).send({ message: "Id or Qty required" });
    }
    const product = await ProductModel.findById(id);
    if (!product) {
      return res.status(404).send({ message: "Product not found" });
    }
    let updatedQty = product.qty - qty;
    if (updatedQty <= 0) {
      updatedQty = 0;
      product.active = false;
    }
    product.qty = updatedQty;
    await product.save();
    res.status(200).send({ message: "Qty updated" });
  } catch (err) {
    console.log(err);
    res.status(500).send({ message: "Server error" });
  }
};
