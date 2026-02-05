import UniversityModel from "../Models/University.js";
import fs from "fs";

export const CreateUniversity = async (req, res) => {
  try {
    const UnivData = await UniversityModel.create({
      name: req.body.name,
      image: req?.file?.filename,
    });
    if (UnivData) res.status(200).send({ message: "University Created!!!" });
    else res.status(400).send({ message: "University Not Created!!!" });
  } catch (error) {
    console.log("Faild To Submit Data !!!");
  }
};
export const GetUniversity = async (req, res) => {
  try {
    const univData = await UniversityModel.find();
    res.status(200).send({ univData });
  } catch (error) {
    console.log("Fail To Submit Data");
  }
};
export const UpdateUniversity = async (req, res) => {
  try {
    const UnivData = await UniversityModel.findByIdAndUpdate({
      _id: req.body.id,
    });
    if (!UnivData) {
      res.status(400).send({ message: "University Not Found!!!" });
    }
    // if new image upload -> delete old image
    if (req.file) {
      const oldImage = "UniversityImage/" + UnivData.image;
      if (fs.existsSync(oldImage)) {
        fs.unlinkSync(oldImage);
      }
      UnivData.image = req.file.filename;
    }
    UnivData.name = req.body.name || UnivData.name;
    await UnivData.save();
    res.status(200).send({ message: "Universsity Update!!!" });
  } catch (error) {
    console.log("Fail To Submit Data");
  }
};
export const DeleteUniversity = async (req, res) => {
  try {
    const UnivData = await UniversityModel.findOneAndDelete({
      _id: req.body.id,
    });
    if (!UnivData) {
      res.status(400).send({ message: "University Not Found!!!" });
    }
    if (UnivData.image) {
      const oldImagePath = "UniversityImage/" + UnivData.image;
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }
    if (UnivData) res.status(201).send({ message: "University Deleted!!!" });
    else res.status(400).send({ message: "University Not Deleted!!!" });
  } catch (error) {
    console.log("Fail To Submit Data!!!");
  }
};
