import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import ROUTES from "../../navigation/Routes";
import axios from "axios";

function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [formError, setFormError] = useState({ email: "", password: "" });

  function loginUser() {
    axios
      .post("http://localhost:8081/login", form)
      .then((d) => {
        localStorage.setItem("id", d.data.id);
        localStorage.setItem("role", d.data.role);
        localStorage.setItem("username", form.email);
        if (d.data.role === "admin") navigate(ROUTES.university.name);
        else navigate(ROUTES.home.name);
      })
      .catch(() => {
        alert("Wrong User/Password !!!");
        setForm({ email: "", password: "" });
      });
  }

  function onLoginSubmit() {
    let errors = false;
    let error = { email: "", password: "" };

    if (form.email.trim().length === 0) {
      errors = true;
      error = { ...error, email: "Email Empty !!!" };
    }
    if (form.password.trim().length === 0) {
      errors = true;
      error = { ...error, password: "Password is Empty !!!" };
    }

    if (errors) setFormError(error);
    else {
      setFormError(error);
      loginUser();
    }
  }

  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  return (
    <>
      <div>
        <div className="row p-2 m-2">
          <div className="card text-center mx-auto">
            <div className="card-header bg-info text-dark">
              <b>Login</b>
            </div>

            <div className="card-body">
              <div className="form-group row">
                <label className="col-4">
                  <b>User Name</b>
                </label>
                <div className="col-8">
                  <input
                    type="text"
                    name="email"
                    className="form-control"
                    onChange={changeHandler}
                    value={form.email}
                  />
                  <p className="text-danger">{formError.email}</p>
                </div>
              </div>

              <div className="form-group row">
                <label className="col-4">
                  <b>Password</b>
                </label>
                <div className="col-8">
                  <input
                    type="password"
                    name="password"
                    className="form-control"
                    onChange={changeHandler}
                    value={form.password}
                  />
                  <p className="text-danger">{formError.password}</p>
                </div>
              </div>
            </div>

            <div className="card-footer text-muted">
              <button className="btn btn-outline-info" onClick={onLoginSubmit}>
                Login
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;
