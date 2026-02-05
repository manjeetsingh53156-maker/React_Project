import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ROUTES from "../../../navigation/Routes";
//import { UpdateDepartment } from "../../../../../BackEnd/Controller/Department";
// ya humna huke bnaya query string ko use karna ka liya
function useQuery() {
  const { search } = useLocation();
  return React.useMemo(() => new URLSearchParams(search), [search]);
}
function Department() {
  const query = useQuery();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: "",
    image: null,
    universityId: query.get("id"),
  });
  const [departmentId, setDepartmentId] = useState(null);
  const [departments, setDepartments] = useState(null);
  const [formError, setFormError] = useState({ name: "", image: "" });
  const [preview, setPreview] = useState("");
  const changeHandler = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  function getDepartmentByUniversityId() {
    axios
      .get("http://localhost:8081/department?universityId=" + query.get("id"))
      .then((d) => {
        setDepartments(d.data.depData);
        console.log(d.data.depData);
      })
      .catch((error) => {
        alert("error ?. message");
      });
  }
  useEffect(() => {
    getDepartmentByUniversityId();
  }, []);
  function saveDepartment() {
    try {
      let formData = new FormData();
      formData.append("name", form.name);
      formData.append("image", form.image, form.image.name);
      formData.append("universityId", query.get("id"));
      axios
        .post("http://localhost:8081/department", formData, {
          "content-type": "multipart/form-data",
        })
        .then((d) => {
          alert(d.data.message);
          getDepartmentByUniversityId();
          resetForm();
        });
    } catch (error) {
      alert(error?.message);
    }
  }
  function updateDepartment() {
    try {
      let formData = new FormData();
      formData.append("name", form.name);
      formData.append("image", form.image);
      formData.append("universityId", query.get("id"));
      formData.append("id", departmentId);
      axios
        .put("http://localhost:8081/department", formData, {
          "content-type": "multipart/form-data",
        })
        .then((d) => {
          alert(d.data.message);
          getDepartmentByUniversityId();
          resetForm();
        });
    } catch (error) {
      alert(error?.message);
    }
  }

  function onDepartmentSubmit() {
    let Errors = false;
    let error = { name: "", image: "" };
    if (form.name.trim().length == 0) {
      Errors = true;
      error = { ...error, name: "University name is empty!!!" };
    }
    if (form.image == null) {
      Errors = true;
      error = { ...error, image: "Pls Select Image!!!" };
    }
    if (Errors) {
      setFormError(error);
    } else {
      setFormError(error);
      departmentId ? updateDepartment() : saveDepartment();
    }
  }

  function deleteDepartment(id) {
    try {
      let ans = window.confirm("Want To Delete Data");
      if (!ans) return;
      else {
        axios
          .delete("http://localhost:8081/department", { data: { id: id } })
          .then((d) => {
            alert(d.data.message);
            getDepartmentByUniversityId();
          });
      }
    } catch (error) {
      alert(error?.message);
    }
  }

  function resetForm() {
    setForm({ name: "", image: "" });
  }
  function renderBody() {
    return departments?.map((item) => {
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
                  ROUTES.product.name + "?id=" + item._id + "&name=" + item.name
                );
              }}
            >
              Add Product
            </button>
          </td>
          <td>
            <button
              className="btn btn-info"
              onClick={() => {
                setDepartmentId(item._id);
                setForm({ ...form, name: item.name, image: item.image });
                const fullImageUrl = `http://localhost:8081/department/${item.image}`;
                setPreview(fullImageUrl);
              }}
            >
              Edit
            </button>
          </td>
          <td>
            <button
              className="btn btn-danger"
              onClick={() => {
                deleteDepartment(item._id);
              }}
            >
              Delete
            </button>
          </td>
        </tr>
      );
    });
  }
  return (
    <>
      <div className="row p-2 m-2">
        <div class="card text-center mx-auto">
          <div class="card-header bg-primary text-white fs-9">
            <b>{departmentId ? "Edit Department" : "Add New Department"}</b>
          </div>
          <div class="card-body">
            <div className="form-group row">
              <label className="col-4" for="univName">
                Univ Name:
              </label>
              <div className="col-8">
                <input
                  className="form-control"
                  id="univName"
                  type="text"
                  value={query.get("name")}
                />
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4" for="DeptName">
                DeptName:
              </label>
              <div className="col-8">
                <input
                  className="form-control"
                  type="text"
                  name="name"
                  onChange={changeHandler}
                  value={form.name}
                />
                <p className="text-danger">{formError.name}</p>
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4" for="DepImage">
                DepImage:
              </label>
              <div className="col-8">
                <input
                  className="form-control"
                  id="DepImage"
                  type="file"
                  onChange={(e) => {
                    let file = e.target.files[0];
                    setForm({ ...form, image: file });
                  }}
                />
                <p className="text-danger">{formError.image}</p>
              </div>
            </div>
          </div>
          <div class="card-footer text-muted">
            <button
              className="btn btn-outline-primary"
              onClick={() => {
                onDepartmentSubmit();
              }}
            >
              <b>{departmentId ? "Update" : "Save"}</b>
            </button>
          </div>
        </div>
      </div>
      <div className="row p-2 m-2">
        {/* <button
          className="btn btn-outline-dark"
          onClick={() => {
            navigate(ROUTES.university.name);
          }}
        >
          Back To University
        </button> */}
        <button className="btn btn-outline-dark" onClick={() => navigate(-1)}>
          Back To University
        </button>
      </div>
      <div className="border p-2 m-2">
        <table className="table table-border table-hover table-active">
          <thead>
            <tr>
              <th>DepImage</th>
              <th>DepName</th>
              <th>Add Product</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>{renderBody()}</tbody>
        </table>
      </div>
    </>
  );
}

export default Department;
