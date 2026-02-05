import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../../../component/Header";
import ROUTES from "../../../navigation/Routes";

function useQuery() {
  const { search } = useLocation();
  return React.useMemo(() => new URLSearchParams(search), [search]);
}
function UserProduct() {
  const query = useQuery();
  const navigate = useNavigate();
  const [product, setProducts] = useState(null);
  function getProductByDepartment() {
    axios
      .get("http://localhost:8081/product?departmentId=" + query.get("id"))
      .then((d) => {
        setProducts(d.data.proData);
        console.log(d.data.proData);
      })
      .catch((e) => {
        alert("error ?. message");
      });
  }
  useEffect(() => {
    getProductByDepartment();
  }, []);
  function renderProduct() {
    return product?.map((item) => {
      return (
        <div className="col-3">
          <div className="card">
            <div className="card-header bg-danger text-white">
              <b>Product</b>
            </div>
            <img
              className="card-img-top"
              src={"http://localhost:8081/" + item.images[0]}
              height="290px"
              width="100px"
              alt="Card image cap"
            />
            <div className="card-body">
              <h5 class="card-title">
                <b>{item.name}</b>
              </h5>
              <p class="card-text">{item.description}</p>
              <h5 className="card-text">Prise:{item.prise}</h5>
            </div>
            <div className="card-footer">
              <a
                href="#"
                class="btn btn-primary"
                onClick={() => {
                  navigate(ROUTES.productDetails.name + "?id=" + item._id);
                }}
              >
                View
              </a>
            </div>
          </div>
        </div>
      );
    });
  }
  return (
    <>
      <Header />
      <div className="row border p-2 m-2">{renderProduct()}</div>
    </>
  );
}

export default UserProduct;
