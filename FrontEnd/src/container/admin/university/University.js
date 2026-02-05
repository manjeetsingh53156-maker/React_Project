import React, { useEffect, useState } from "react";
import axios from "axios";
import Header from "../../../component/Header";
import { useNavigate } from "react-router-dom";
import ROUTES from "../../../navigation/Routes";

function University() {
  const [form, setForm] = useState({ name: "", image: null });
  const [formError, setFormError] = useState({ name: "", image: null });
  const [universities, setUniversities] = useState(null);
  const [universityId, setUniversityId] = useState(null);
  const navigate = useNavigate();
  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  useEffect(() => {
    getUniversity();
  }, []);
  function getUniversity() {
    axios
      .get("http://localhost:8081/university")
      .then((d) => {
        setUniversities(d.data.univData);
      })
      .catch((error) => {
        alert("error ? .message");
      });
  }
  function saveUniversity() {
    try {
      let formData = new FormData();
      formData.append("name", form.name);
      formData.append("image", form.image, form.image.name);
      axios
        .post("http://localhost:8081/university", formData, {
          "content-type": "multipart/form-data",
        })
        .then((d) => {
          alert(d.data.message);
          getUniversity();
          resetForm();
        });
    } catch (error) {
      alert(error?.message);
    }
  }
  function resetForm() {
    setForm({ name: "" });
  }
  function UpdateUniversity() {
    try {
      let formData = new FormData();
      formData.append("name", form.name);
      formData.append("id", universityId);
      formData.append("image", form.image);
      axios
        .put("http://localhost:8081/university", formData, {
          "content.type": "multipart/form-data",
        })
        .then((d) => {
          alert(d.data.message);
          getUniversity();
          resetForm();
        });
    } catch (error) {
      alert(error?.message);
    }
  }
  function DeleteUniversity(id) {
    try {
      let ans = window.confirm("Want To Delete Data!!!");
      if (!ans) return;
      axios
        .delete("http://localhost:8081/university", { data: { id: id } })
        .then((d) => {
          alert(d.data.message);
          getUniversity();
        });
    } catch (error) {
      alert(error?.message);
    }
  }
  function renderUniversity() {
    return universities?.map((item) => {
      return (
        <tr>
          <td>
            <img
              src={"http://localhost:8081/" + item.image}
              height="150px"
              width="150px"
            />
          </td>
          <td>{item.name}</td>
          <td>
            <button
              className="btn btn-success"
              onClick={() => {
                navigate(
                  ROUTES.department.name +
                    "?id=" +
                    item._id +
                    "&name=" +
                    item.name
                );
              }}
            >
              Add Department
            </button>
          </td>
          <td>
            <button
              className="btn btn-info"
              onClick={() => {
                setUniversityId(item._id);
                setForm({ form, name: item.name, image: item.image });
              }}
            >
              Edit
            </button>
          </td>
          <td>
            <button
              className="btn btn-danger"
              onClick={() => {
                DeleteUniversity(item._id);
              }}
            >
              Delete
            </button>
          </td>
        </tr>
      );
    });
  }
  function onUniversitySubmit() {
    let errors = false;
    let error = { name: "", image: "" };
    if (form.name.trim().length == 0) {
      errors = true;
      error = { ...error, name: "University name is empty!!!" };
    }
    if (form.image == null) {
      errors = true;
      error = { ...error, image: "Please Select Image!!!" };
    }
    if (errors) {
      setFormError(error);
    } else {
      setFormError(error);
      universityId ? UpdateUniversity() : saveUniversity();
    }
  }

  return (
    <>
      <Header />
      <div className="row p-3 m-3">
        <div class="card text-center mx-auto">
          <div class="card-header bg-dark text-white">
            {universityId ? "Edit University" : "Add New University"}
          </div>
          <div class="card-body">
            <div className="form-group row">
              <label className="col-4" for="name">
                <b>Name:</b>
              </label>
              <div className="col-8">
                <input
                  type="text"
                  name="name"
                  className="form-control"
                  onChange={changeHandler}
                  value={form.name}
                  id="name"
                />
                <p className="text-danger">{formError.name}</p>
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4" for="image">
                <b>Image:</b>
              </label>
              <div className="col-8">
                <input
                  type="file"
                  className="form-control"
                  name="image"
                  onChange={(e) => {
                    let file = e.target.files[0];
                    setForm({ ...form, image: file });
                  }}
                />
                <p className="text-danger">{formError.image}</p>
              </div>
            </div>
          </div>
          <div class="card-footer text-white">
            <button
              className="btn btn-outline-dark"
              onClick={() => {
                onUniversitySubmit();
              }}
            >
              {universityId ? "Update" : "Save"}
            </button>
          </div>
        </div>
      </div>
      <div className="border m-2 p-2">
        <table className="table table-active table-hover table-border">
          <thead>
            <tr>
              <th>University Image</th>
              <th>University Name</th>
              <th>Add Department</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>{renderUniversity()}</tbody>
        </table>
      </div>
    </>
  );
}

export default University;
