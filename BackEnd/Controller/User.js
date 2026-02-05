// import UserModel from "../Models/User.js";
// import bcrypt from "bcrypt";
// export const Register = async (req, res) => {
//   try {
//     let userInDb = await UserModel.findOne({ email: req.body.email });
//     if (userInDb) res.status(400).send({ message: "User in use" });
//     const hashPassword = await bcrypt.hash(req.body.password, 10);
//     let userData = await UserModel.create({
//       name: req.body.name,
//       lastName: req.body.lastName,
//       email: req.body.email,
//       password: hashPassword,
//       role: req.body.role,
//       profilePicture: req.file?.filename,
//     });
//     if (userData) res.status(201).send({ message: "User created !!!" });
//     else res.status(404).send({ message: "Unable to craete user!!" });
//   } catch (error) {
//     console.log("Faild to submit data");
//   }
// };
// export const Login = async (req, res) => {
//   try {
//     let userInDb = await UserModel.findOne({
//       email: req.body.email,
//     });
//     let isMatch = await bcrypt.compare(req.body.password, userInDb.password);
//     if (isMatch)
//       res
//         .status(200)
//         .send({ id: userInDb._id, role: userInDb.role, email: userInDb.email });
//     else return res.status(404).send({ message: "Wrong/Pwd!!" });
//   } catch (error) {
//     console.log("Failed To Submit Data!!");
//   }
// };

// import UserModel from "../Models/User.js";
// import bcrypt from "bcrypt";

// /* ================= REGISTER ================= */
// export const Register = async (req, res) => {
//   try {
//     const userInDb = await UserModel.findOne({ email: req.body.email });

//     if (userInDb) {
//       return res.status(400).send({ message: "User already exists" });
//     }

//     const hashPassword = await bcrypt.hash(req.body.password, 10);

//     const userData = await UserModel.create({
//       name: req.body.name,
//       lastName: req.body.lastName,
//       email: req.body.email,
//       password: hashPassword,
//       role: req.body.role || "user",
//       profilePic: req.file?.filename,
//       phone: req.body.phone,
//       address: req.body.address,
//     });

//     res.status(201).send({ message: "User created successfully" });
//   } catch (error) {
//     console.log(error);
//     res.status(500).send({ message: "Failed to register user" });
//   }
// };

// /* ================= LOGIN ================= */
// export const Login = async (req, res) => {
//   try {
//     const userInDb = await UserModel.findOne({ email: req.body.email });

//     if (!userInDb) {
//       return res.status(404).send({ message: "User not found" });
//     }

//     const isMatch = await bcrypt.compare(req.body.password, userInDb.password);

//     if (!isMatch) {
//       return res.status(401).send({ message: "Wrong password" });
//     }

//     res.status(200).send({
//       id: userInDb._id,
//       role: userInDb.role,
//       email: userInDb.email,
//     });
//   } catch (error) {
//     console.log(error);
//     res.status(500).send({ message: "Login failed" });
//   }
// };

// /* ================= GET USER BY ID ================= */
// export const getUserById = async (req, res) => {
//   try {
//     const user = await UserModel.findById(req.params.id).select("-password");

//     if (!user) {
//       return res.status(404).send({ message: "User not found" });
//     }

//     res.status(200).send(user);
//   } catch (error) {
//     console.log(error);
//     res.status(500).send({ message: "Server error" });
//   }
// };

import UserModel from "../Models/User.js";
import bcrypt from "bcrypt";

/* ================= REGISTER ================= */
export const Register = async (req, res) => {
  try {
    const { name, lastName, email, password, phone, address, role } = req.body;

    // 🔴 VALIDATION (MOST IMPORTANT)
    if (!name || !lastName || !email || !password || !phone || !address) {
      return res.status(400).send({
        message:
          "All fields (name, email, phone, address, password) are required",
      });
    }

    const userInDb = await UserModel.findOne({ email });
    if (userInDb) {
      return res.status(400).send({ message: "User already exists" });
    }

    const hashPassword = await bcrypt.hash(password, 10);

    await UserModel.create({
      name,
      lastName,
      email,
      password: hashPassword,
      phone,
      address,
      role: role || "user",
      profilePic: req.file?.filename || "",
    });

    res.status(201).send({ message: "User created successfully" });
  } catch (error) {
    console.log("REGISTER ERROR 👉", error.message);
    res.status(500).send({ message: error.message });
  }
};

/* ================= LOGIN ================= */
export const Login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const userInDb = await UserModel.findOne({ email });
    if (!userInDb) {
      return res.status(404).send({ message: "User not found" });
    }

    const isMatch = await bcrypt.compare(password, userInDb.password);
    if (!isMatch) {
      return res.status(401).send({ message: "Wrong password" });
    }

    res.status(200).send({
      id: userInDb._id,
      role: userInDb.role,
      email: userInDb.email,
    });
  } catch (error) {
    console.log("LOGIN ERROR 👉", error.message);
    res.status(500).send({ message: error.message });
  }
};

/* ================= GET USER BY ID ================= */
export const getUserById = async (req, res) => {
  try {
    const user = await UserModel.findById(req.params.id).select("-password");

    if (!user) {
      return res.status(404).send({ message: "User not found" });
    }

    res.status(200).send(user);
  } catch (error) {
    console.log("GET USER ERROR 👉", error.message);
    res.status(500).send({ message: error.message });
  }
};
