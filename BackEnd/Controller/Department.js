import DepartmentModel from "../Models/Department.js";
import fs from "fs";

export const createDepartment = async (req, res) => {
  try {
    const DepData = await DepartmentModel.create({
      name: req.body.name,
      image: req?.file?.filename,
      university: req.body.universityId,
    });
    if (DepData) res.status(200).send({ message: "Department Created!!!" });
    else res.status(400).send({ message: "Department Not Created!!!" });
  } catch (error) {
    console.log("Fail To Submit Data!!!");
  }
};
export const UpdateDepartmentn = async (req, res) => {
  try {
    const DepData = await DepartmentModel.findByIdAndUpdate({
      _id: req.body.id,
    });
    if (!DepData) {
      res.status(400).send({ message: "Department Not Found!!!" });
    }
    // if new image upload -> delete old image
    if (req.file) {
      const oldImage = "DepartmentImage/" + DepData.image;
      if (fs.existsSync(oldImage)) {
        fs.unlinkSync(oldImage);
      }
      DepData.image = req.file.filename;
    }
    DepData.name = req.body.name || DepData.name;
    DepData.university = req.body.university || DepData.university;
    await DepData.save();
    res.status(200).send({ message: "Department Update!!!" });
  } catch (error) {
    console.log("Fail To Submit Data");
  }
};
export const DeleteDepartment = async (req, res) => {
  try {
    const DepData = await DepartmentModel.findOneAndDelete({
      _id: req.body.id,
    });
    if (!DepData) {
      res.status(400).send({ message: "Department Not Found!!!" });
    }
    if (DepData.image) {
      const oldImagePath = "DepartmentImage/" + DepData.image;
      if (fs.existsSync(oldImagePath)) {
        fs.unlinkSync(oldImagePath);
      }
    }
    if (DepData) res.status(200).send({ message: "Department Deleted!!!" });
    else res.status(400).send({ message: "Department Not Deleted!!!" });
  } catch (error) {
    console.log("Fail To Submit Data!!!");
  }
};
export const GetDepartment = async (req, res) => {
  try {
    const depData = await DepartmentModel.find({
      university: req.query.universityId,
    }).populate("university");
    res.status(200).send({ depData });
  } catch (error) {
    console.log("Find To Submit Data");
  }
};
