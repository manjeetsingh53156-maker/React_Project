// import axios from "axios";
// import React, { useState } from "react";
// import ROUTES from "../../navigation/Routes";
// import { useNavigate } from "react-router-dom";

// function Register() {
//   const navigate = useNavigate();
//   const [form, setForm] = useState({
//     name: "",
//     lastName: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const [formError, setFormError] = useState({
//     name: "",
//     lastName: "",
//     email: "",
//     password: "",
//     confirmPassword: "",
//   });

//   const changeHandler = (e) => {
//     setForm({ ...form, [e.target.name]: e.target.value });
//   };

//   function saveUser() {
//     axios
//       .post("http://localhost:8081/register", form)
//       .then((d) => {
//         alert(d.data.message);
//         navigate(ROUTES.login.name);
//       })
//       .catch(() => {
//         alert("Something went wrong");
//       });
//   }

//   function onSubmitUser() {
//     let Errors = false;
//     let error = {
//       name: "",
//       lastName: "",
//       email: "",
//       password: "",
//       confirmPassword: "",
//     };

//     if (!form.name.trim()) {
//       Errors = true;
//       error.name = "First Name is required";
//     }

//     if (!form.lastName.trim()) {
//       Errors = true;
//       error.lastName = "Last Name is required";
//     }

//     if (!form.email.trim()) {
//       Errors = true;
//       error.email = "Email is required";
//     }

//     if (!form.password.trim()) {
//       Errors = true;
//       error.password = "Password is required";
//     }

//     if (form.password !== form.confirmPassword) {
//       Errors = true;
//       error.confirmPassword = "Passwords must match";
//     }

//     setFormError(error);

//     if (!Errors) {
//       saveUser();
//     }
//   }

//   return (
//     <>
//       <div className="row p-2 m-2">
//         <div className="card text-center mx-auto">
//           <div className="card-header text-black bg-info fs-1">
//             <b>Register</b>
//           </div>

//           <div className="card-body">
//             {/* First Name */}
//             <div className="form-group row">
//               <label className="col-4" htmlFor="firstName">
//                 First Name:
//               </label>
//               <div className="col-8">
//                 <input
//                   className="form-control"
//                   name="name"
//                   id="firstName"
//                   type="text"
//                   value={form.name}
//                   onChange={changeHandler}
//                 />
//                 <p className="text-danger">{formError.name}</p>
//               </div>
//             </div>

//             {/* Last Name */}
//             <div className="form-group row">
//               <label className="col-4" htmlFor="lastName">
//                 Last Name:
//               </label>
//               <div className="col-8">
//                 <input
//                   className="form-control"
//                   name="lastName"
//                   id="lastName"
//                   type="text"
//                   value={form.lastName}
//                   onChange={changeHandler}
//                 />
//                 <p className="text-danger">{formError.lastName}</p>
//               </div>
//             </div>

//             {/* Email */}
//             <div className="form-group row">
//               <label className="col-4" htmlFor="email">
//                 Email:
//               </label>
//               <div className="col-8">
//                 <input
//                   className="form-control"
//                   name="email"
//                   id="email"
//                   type="text"
//                   value={form.email}
//                   onChange={changeHandler}
//                 />
//                 <p className="text-danger">{formError.email}</p>
//               </div>
//             </div>

//             {/* Password */}
//             <div className="form-group row">
//               <label className="col-4" htmlFor="password">
//                 Password:
//               </label>
//               <div className="col-8">
//                 <input
//                   className="form-control"
//                   name="password"
//                   id="password"
//                   type="password"
//                   value={form.password}
//                   onChange={changeHandler}
//                 />
//                 <p className="text-danger">{formError.password}</p>
//               </div>
//             </div>

//             {/* Confirm Password */}
//             <div className="form-group row">
//               <label className="col-4" htmlFor="confirmPassword">
//                 Confirm Password:
//               </label>
//               <div className="col-8">
//                 <input
//                   className="form-control"
//                   name="confirmPassword"
//                   id="confirmPassword"
//                   type="password"
//                   value={form.confirmPassword}
//                   onChange={changeHandler}
//                 />
//                 <p className="text-danger">{formError.confirmPassword}</p>
//               </div>
//             </div>
//           </div>
//           <div className="card-footer text-muted">
//             <button className="btn btn-info" onClick={onSubmitUser}>
//               Register
//             </button>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Register;

import axios from "axios";
import React, { useState } from "react";
import ROUTES from "../../navigation/Routes";
import { useNavigate } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    lastName: "",
    email: "",
    phone: "", // ✅ ADD
    address: "", // ✅ ADD
    password: "",
    confirmPassword: "",
  });

  const [formError, setFormError] = useState({
    name: "",
    lastName: "",
    email: "",
    phone: "", // ✅ ADD
    address: "", // ✅ ADD
    password: "",
    confirmPassword: "",
  });

  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  function saveUser() {
    axios
      .post("http://localhost:8081/register", form)
      .then((d) => {
        alert(d.data.message);
        navigate(ROUTES.login.name);
      })
      .catch(() => {
        alert("Something went wrong");
      });
  }

  function onSubmitUser() {
    let Errors = false;
    let error = {
      name: "",
      lastName: "",
      email: "",
      phone: "",
      address: "",
      password: "",
      confirmPassword: "",
    };

    if (!form.name.trim()) {
      Errors = true;
      error.name = "First Name is required";
    }

    if (!form.lastName.trim()) {
      Errors = true;
      error.lastName = "Last Name is required";
    }

    if (!form.email.trim()) {
      Errors = true;
      error.email = "Email is required";
    }

    if (!form.phone.trim()) {
      Errors = true;
      error.phone = "Phone number is required";
    }

    if (!form.address.trim()) {
      Errors = true;
      error.address = "Address is required";
    }

    if (!form.password.trim()) {
      Errors = true;
      error.password = "Password is required";
    }

    if (form.password !== form.confirmPassword) {
      Errors = true;
      error.confirmPassword = "Passwords must match";
    }

    setFormError(error);

    if (!Errors) {
      saveUser();
    }
  }

  return (
    <div className="row p-2 m-2">
      <div className="card text-center mx-auto" style={{ maxWidth: "600px" }}>
        <div className="card-header text-black bg-info fs-1">
          <b>Register</b>
        </div>

        <div className="card-body">
          {/* First Name */}
          <input
            className="form-control mb-2"
            name="name"
            placeholder="First Name"
            value={form.name}
            onChange={changeHandler}
          />
          <p className="text-danger">{formError.name}</p>

          {/* Last Name */}
          <input
            className="form-control mb-2"
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={changeHandler}
          />
          <p className="text-danger">{formError.lastName}</p>

          {/* Email */}
          <input
            className="form-control mb-2"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={changeHandler}
          />
          <p className="text-danger">{formError.email}</p>

          {/* Phone */}
          <input
            className="form-control mb-2"
            name="phone"
            placeholder="Phone Number"
            value={form.phone}
            onChange={changeHandler}
          />
          <p className="text-danger">{formError.phone}</p>

          {/* Address */}
          <textarea
            className="form-control mb-2"
            name="address"
            placeholder="Address"
            value={form.address}
            onChange={changeHandler}
          />
          <p className="text-danger">{formError.address}</p>

          {/* Password */}
          <input
            className="form-control mb-2"
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={changeHandler}
          />
          <p className="text-danger">{formError.password}</p>

          {/* Confirm Password */}
          <input
            className="form-control mb-2"
            name="confirmPassword"
            type="password"
            placeholder="Confirm Password"
            value={form.confirmPassword}
            onChange={changeHandler}
          />
          <p className="text-danger">{formError.confirmPassword}</p>
        </div>

        <div className="card-footer">
          <button className="btn btn-info w-100" onClick={onSubmitUser}>
            Register
          </button>
        </div>
      </div>
    </div>
  );
}

export default Register;
