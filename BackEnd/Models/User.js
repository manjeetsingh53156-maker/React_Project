// import mongoose from "mongoose";
// const UserSchema = mongoose.Schema(
//   {
//     name: {
//       type: String,
//       required: true,
//     },
//     lastName: {
//       type: String,
//       required: true,
//     },
//     email: {
//       type: String,
//       required: true,
//     },
//     password: {
//       type: String,
//       required: true,
//     },
//     profilePic: {
//       type: String,
//     },
//     role: {
//       type: String,
//       default: "user",
//     },
//   },
//   { timestamps: true }
// );
// const UserModel = mongoose.model("user", UserSchema);
// export default UserModel;

import mongoose from "mongoose";

const UserSchema = mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    lastName: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    password: {
      type: String,
      required: true,
    },

    // ✅ ADD THESE (VERY IMPORTANT)
    phone: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },

    profilePic: {
      type: String,
    },
    role: {
      type: String,
      default: "user",
    },
  },
  { timestamps: true },
);

const UserModel = mongoose.model("user", UserSchema);
export default UserModel;
