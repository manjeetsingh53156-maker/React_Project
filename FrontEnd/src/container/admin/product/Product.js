import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import ROUTES from "../../../navigation/Routes";
import axios from "axios";

function useQuery() {
  const { search } = useLocation();
  return React.useMemo(() => new URLSearchParams(search), [search]);
}

function Product() {
  const [products, setProducts] = useState(null);
  const [productId, setProductId] = useState(null);
  const [preview, setPreview] = useState("");
  const query = useQuery();
  const navigate = useNavigate();
  // const [selectedImages, setSelectedImages] = useState([]);
  const [existingImages, setExistingImages] = useState([]);
  const [newImages, setNewImages] = useState([]);
  const [form, setForm] = useState({
    name: "",
    images: "",
    departmentId: query.get("id"),
    description: "",
    qty: 10,
    prise: 0,
  });

  const [formError, setFormError] = useState({
    name: "",
    images: "",
    description: "",
    qty: "",
    prise: "",
  });

  const changeHandler = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  function getProductByDepartment() {
    axios
      .get("http://localhost:8081/product?departmentId=" + query.get("id"))
      .then((d) => {
        setProducts(d.data.proData);
      })
      .catch((error) => {
        alert(error?.message);
      });
  }
  useEffect(() => {
    getProductByDepartment();
  }, []);

  function saveProduct() {
    try {
      let formData = new FormData();
      for (let i = 0; i < newImages.length; i++) {
        formData.append("images", newImages[i]);
      }
      formData.append("name", form.name);
      formData.append("description", form.description);
      formData.append("prise", form.prise);
      formData.append("qty", form.qty);
      formData.append("departmentId", form.departmentId);
      axios
        .post("http://localhost:8081/product", formData, {
          "content-type": "multipart/form-data",
        })
        .then((d) => {
          alert(d.data.message);
          getProductByDepartment();
          resetForm();
          setNewImages([]);
        });
    } catch (error) {
      alert(error?.message);
    }
  }

  // function updateProduct() {
  //   try {
  //     let formData = new FormData();
  //     for (let i = 0; i < form.images.length; i++) {
  //       formData.append("images", form.images[i], form.images[i].name);
  //     }
  //     formData.append("name", form.name);
  //     formData.append("description", form.description);
  //     formData.append("prise", form.prise);
  //     formData.append("qty", form.qty);
  //     formData.append("departmentId", form.departmentId);
  //     formData.append("id", productId);
  //     axios
  //       .put("http://localhost:8081/product", formData, {
  //         "content-type": "multipart/form-data",
  //       })
  //       .then((d) => {
  //         alert(d.data.message);
  //         getProductByDepartment();
  //         resetForm();
  //       });
  //   } catch (error) {
  //     alert(error?.message);
  //   }
  // }

  //Edit Product
  const editProduct = (item) => {
    setProductId(item._id);
    setForm({
      name: item.name,
      description: item.description,
      prise: item.prise,
      qty: item.qty,
      departmentId: item.departmentId,
    });
    setExistingImages(item.images);
    setNewImages([]);
  };

  //Delete Single Image
  const deleteImage = async (index) => {
    try {
      let formData = new FormData();
      formData.append("id", productId);
      formData.append("deleteIndex", index);
      const res = await axios.put("http://localhost:8081/product", formData);
      alert(res.data.message);
      const updateImages = [...existingImages];
      updateImages.splice(index, 1);
      setExistingImages(updateImages);
    } catch (error) {
      alert("Delete Fail!!!");
    }
  };

  //Update Product
  const updateProduct = async () => {
    let formData = new FormData();
    formData.append("id", productId);
    formData.append("name", form.name);
    formData.append("description", form.description);
    formData.append("prise", form.prise);
    formData.append("qty", form.qty);
    formData.append("departmentId", form.departmentId);

    if (newImages.length > 0) {
      formData.append("append", "true");
      newImages.forEach((img) => formData.append("images", img));
    }
    await axios.put("http://localhost:8081/product", formData);
    alert("product Updated !!!");
    getProductByDepartment();
  };

  function resetForm() {
    setForm({
      name: "",
      images: "",
      departmentId: query.get("id"),
      description: "",
      qty: 10,
      prise: 0,
    });
  }

  function deleteProduct(id) {
    try {
      let ans = window.confirm("Want To Delete Data!!!");
      if (!ans) return;
      else {
        axios
          .delete("http://localhost:8081/product", { data: { id: id } })
          .then((d) => {
            alert(d.data.message);
            getProductByDepartment();
            resetForm();
          });
      }
    } catch (error) {
      alert(error?.message);
    }
  }

  function renderProduct() {
    return products?.map((item) => {
      return (
        <tr>
          <td>
            <img
              src={`http://localhost:8081/${item.images[0]}`}
              height="150px"
              width="150px"
            />
          </td>
          <td>{item.name}</td>
          <td>{item.description}</td>
          <td>{item.qty}</td>
          <td>{item.prise}</td>
          <td>
            <button className="btn btn-info" onClick={() => editProduct(item)}>
              Edit
            </button>
          </td>
          <td>
            <button
              className="btn btn-danger"
              onClick={() => {
                deleteProduct(item._id);
              }}
            >
              Delete
            </button>
          </td>
        </tr>
      );
    });
  }

  function onProductSubmit() {
    let Errors = false;
    let Error = { name: "", images: "", description: "", qty: "", prise: "" };
    if (form.name.trim().length == 0) {
      Errors = true;
      Error = { ...Error, name: "Product Name Empty!!!" };
    }
    if (form.name.trim().length == 0) {
      Errors = true;
      Error = { ...Error, description: "Product Description Empty!!!" };
    }
    if (form.prise == 0 || form.prise == "") {
      Errors = true;
      Error = { ...Error, prise: "Product Price Empty !!!" };
    }
    if (form.qty == 0 || form.qty == "") {
      Errors = true;
      Error = { ...Error, qty: "Product Qty Empty !!!" };
    }
    if (!productId && newImages.length === 0) {
      Errors = true;
      Error = { ...Error, images: "Product Images Empty!!!" };
    }
    if (Errors) setFormError(Error);
    else {
      setFormError(Error);
      productId ? updateProduct() : saveProduct();
    }
  }
  return (
    <>
      <div className="row p-2 m-2">
        <div class="card text-center mx-auto">
          <div class="card-header bg-dark text-white fs-9">
            <b>{productId ? "Edit Product" : "New Product"}</b>
          </div>
          <div class="card-body">
            <div className="form-group row">
              <label className="col-4" for="DepName">
                <b>Dep name :</b>
              </label>
              <div className="col-8">
                <input
                  className="form-control"
                  id="DepName"
                  type="text"
                  value={query.get("name")}
                />
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4" for="ProName">
                <b>Product name :</b>
              </label>
              <div className="col-8">
                <input
                  className="form-control"
                  id="ProName"
                  type="text"
                  name="name"
                  onChange={changeHandler}
                  value={form.name}
                />
                <p className="text-danger">{formError.name}</p>
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4" for="description">
                <b>description :</b>
              </label>
              <div className="col-8">
                <input
                  className="form-control"
                  id="description"
                  type="text"
                  name="description"
                  onChange={changeHandler}
                  value={form.description}
                />
                <p className="text-danger">{formError.description}</p>
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4" for="qty">
                <b>qty :</b>
              </label>
              <div className="col-8">
                <input
                  className="form-control"
                  id="qty"
                  type="number"
                  name="qty"
                  onChange={changeHandler}
                  value={form.qty}
                />
                <p className="text-danger">{formError.qty}</p>
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4" for="prise">
                <b>prise :</b>
              </label>
              <div className="col-8">
                <input
                  className="form-control"
                  id="prise"
                  type="number"
                  name="prise"
                  onChange={changeHandler}
                  value={form.prise}
                />
                <p className="text-danger">{formError.prise}</p>
              </div>
            </div>
            <div className="form-group row">
              <label className="col-4" for="proImage">
                <b>Product Image:</b>
              </label>
              <div className="col-8">
                <div className="row mt-3">
                  {existingImages.map((img, index) => {
                    return (
                      <div className="col-3 text-center">
                        <img src={`http://localhost:8081/${img}`} width="100" />
                        <button
                          className="btn btn-danger btn-sm mt-1"
                          onClick={() => deleteImage(index)}
                        >
                          Delete
                        </button>
                      </div>
                    );
                  })}
                </div>

                <input
                  className="form-control"
                  id="proImage"
                  multiple
                  type="file"
                  name="files"
                  onChange={(e) => {
                    const files = e.target.files;
                    const arr = [];
                    for (let i = 0; i < files.length; i++) {
                      arr.push(files[i]);
                    }
                    setNewImages(arr);
                  }}
                />
                <p className="text-danger">{formError.images}</p>
              </div>
            </div>
            <div class="card-footer text-muted">
              <button
                className="btn btn-outline-dark"
                onClick={() => {
                  onProductSubmit();
                }}
              >
                <b>{productId ? "update" : "Save"}</b>
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="row p-2 m-2">
        <button className="btn btn-outline-dark" onClick={() => navigate(-1)}>
          Back To Department
        </button>
      </div>
      <div className="border p-2 m-2">
        <table className="table table-border table-hover table-active">
          <thead>
            <tr>
              <th>Product Image</th>
              <th>Product Name</th>
              <th>description</th>
              <th>qty</th>
              <th>prise</th>
              <th>Edit</th>
              <th>Delete</th>
            </tr>
          </thead>
          <tbody>{renderProduct()}</tbody>
        </table>
      </div>
    </>
  );
}
export default Product;
