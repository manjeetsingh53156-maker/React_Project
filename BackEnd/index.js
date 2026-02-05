// import mongoose from "mongoose";
// import express from "express";
// import cors from "cors";
// import dotenv from "dotenv";
// import multer from "multer";
// import {
//   CreateUniversity,
//   DeleteUniversity,
//   GetUniversity,
//   UpdateUniversity,
// } from "./Controller/University.js";
// import {
//   createDepartment,
//   DeleteDepartment,
//   GetDepartment,
//   UpdateDepartmentn,
// } from "./Controller/Department.js";
// import {
//   createProduct,
//   DeleteProduct,
//   GetProductByDepartment,
//   GetProductDetails,
//   UpdateProduct,
//   UpdateProductQty,
// } from "./Controller/Product.js";
// import { Login, Register } from "./Controller/User.js";

// dotenv.config();
// const app = express();
// app.use(express.json());
// app.use(cors());
// //Image code Logic
// const StorageUniv = multer.diskStorage({
//   destination: "UniversityImage/",
//   filename: (req, file, cb) => {
//     cb(null, `${Date.now()}--${file.originalname}`);
//   },
// });
// const uploadUniv = multer({
//   storage: StorageUniv,
// });

// //http://localhost:8081/university
// app.post("/university", uploadUniv.single("image"), CreateUniversity);
// app.put("/university", uploadUniv.single("image"), UpdateUniversity);
// app.delete("/university", DeleteUniversity);
// app.get("/university", GetUniversity);

// //Image logic (Department)
// const StorageDep = multer.diskStorage({
//   destination: "DepartmentImage/",
//   filename: (req, file, cb) => {
//     cb(null, `${Date.now()}--${file.originalname}`);
//   },
// });
// const uploadDep = multer({
//   storage: StorageDep,
// });
// //http://localhost:8081/department
// app.post("/department", uploadDep.single("image"), createDepartment);
// app.put("/department", uploadDep.single("image"), UpdateDepartmentn);
// app.delete("/department", DeleteDepartment);
// app.get("/department", GetDepartment);

// //product image code
// const StoragePro = multer.diskStorage({
//   destination: "ProductImage/",
//   filename: (req, file, cb) => {
//     cb(null, `${Date.now()}--${file.originalname}`);
//   },
// });
// const UploadPro = multer({
//   storage: StoragePro,
// });
// //http://localhost:8081/product
// app.post("/product", UploadPro.array("images"), createProduct);
// app.put("/product", UploadPro.array("images"), UpdateProduct);
// app.delete("/product", DeleteProduct);
// app.get("/productdetails", GetProductDetails);
// app.get("/product", GetProductByDepartment);
// app.put("/updateproductqty", UpdateProductQty);

// app.post("/register", Register);
// app.post("/login", Login);

// app.use(express.static("UniversityImage/"));
// app.use(express.static("DepartmentImage/"));
// app.use(express.static("ProductImage/"));

// mongoose
//   .connect(process.env.DB_URL)
//   .then((d) => {
//     console.log("Data Connected Successfully");
//     app.listen(process.env.PORT, () => {
//       console.log("Data IS Running On Port" + process.env.PORT);
//     });
//   })
//   .catch(() => {
//     console.log("Database Connection Error!!!");
//   });
import mongoose from "mongoose";
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import multer from "multer";

import {
  CreateUniversity,
  DeleteUniversity,
  GetUniversity,
  UpdateUniversity,
} from "./Controller/University.js";

import {
  createDepartment,
  DeleteDepartment,
  GetDepartment,
  UpdateDepartmentn,
} from "./Controller/Department.js";

import {
  createProduct,
  DeleteProduct,
  GetProductByDepartment,
  GetProductDetails,
  UpdateProduct,
  UpdateProductQty,
} from "./Controller/Product.js";

import { Login, Register, getUserById } from "./Controller/User.js";

dotenv.config();

const app = express();
app.use(express.json());
app.use(cors());

/* ================= UNIVERSITY IMAGE ================= */
const StorageUniv = multer.diskStorage({
  destination: "UniversityImage/",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}--${file.originalname}`);
  },
});
const uploadUniv = multer({ storage: StorageUniv });

app.post("/university", uploadUniv.single("image"), CreateUniversity);
app.put("/university", uploadUniv.single("image"), UpdateUniversity);
app.delete("/university", DeleteUniversity);
app.get("/university", GetUniversity);

/* ================= DEPARTMENT IMAGE ================= */
const StorageDep = multer.diskStorage({
  destination: "DepartmentImage/",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}--${file.originalname}`);
  },
});
const uploadDep = multer({ storage: StorageDep });

app.post("/department", uploadDep.single("image"), createDepartment);
app.put("/department", uploadDep.single("image"), UpdateDepartmentn);
app.delete("/department", DeleteDepartment);
app.get("/department", GetDepartment);

/* ================= PRODUCT IMAGE ================= */
const StoragePro = multer.diskStorage({
  destination: "ProductImage/",
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}--${file.originalname}`);
  },
});
const UploadPro = multer({ storage: StoragePro });

app.post("/product", UploadPro.array("images"), createProduct);
app.put("/product", UploadPro.array("images"), UpdateProduct);
app.delete("/product", DeleteProduct);
app.get("/productdetails", GetProductDetails);
app.get("/product", GetProductByDepartment);
app.put("/updateproductqty", UpdateProductQty);

/* ================= USER APIs ================= */
app.post("/register", Register);
app.post("/login", Login);

// ✅ यही वो MAIN CHANGE था (FRONTEND से MATCH करता है)
app.get("/api/users/:id", getUserById);

/* ================= STATIC IMAGES ================= */
app.use(express.static("UniversityImage"));
app.use(express.static("DepartmentImage"));
app.use(express.static("ProductImage"));

/* ================= DB CONNECTION ================= */
mongoose
  .connect(process.env.DB_URL)
  .then(() => {
    console.log("Database Connected Successfully");
    app.listen(process.env.PORT, () => {
      console.log("Server Running On Port " + process.env.PORT);
    });
  })
  .catch(() => {
    console.log("Database Connection Error!!!");
  });
