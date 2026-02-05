import axios from "axios";
import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../../../component/Header";
import ROUTES from "../../../navigation/Routes";

function useQuery() {
  const { search } = useLocation();
  return React.useMemo(() => new URLSearchParams(search), [search]);
}

function UserDepartment() {
  const query = useQuery();
  const [department, setDepartment] = useState(null);
  const navigate = useNavigate();

  function getDepartment() {
    axios
      .get("http://localhost:8081/department?universityId=" + query.get("id"))
      .then((d) => {
        setDepartment(d.data.depData);
        console.log(d.data.depData);
      })
      .catch((e) => {
        alert("error ?. message");
      });
  }
  useEffect(() => {
    getDepartment();
  }, []);
  // debugger;
  function renderDepartment() {
    return department?.map((item) => {
      return (
        <div className="col-3 p-3 m-3">
          <div class="card text-center mx-auto text-center h-100">
            <div class="card-header bg-info text-white fs-9">
              <b>Department's</b>
            </div>
            <img
              class="card-img-top"
              src={"http://localhost:8081/" + item.image}
              height="250px"
              width="200px"
              alt="Card image cap"
            />
            <div class="card-body">
              <h5>
                <b>{item.name}</b>
              </h5>
            </div>
            <div class="card-footer text-muted">
              <a
                href="#"
                className="btn btn-info"
                onClick={() => {
                  navigate(ROUTES.userProduct.name + "?id=" + item._id);
                }}
              >
                Products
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
      <div className="row border p-2 m-2">{renderDepartment()}</div>
    </>
  );
}
export default UserDepartment;
// {
//   /* <button
//                 className="btn btn-info"
//                 onClick={() => {
//                   navigate(ROUTES.userDepartment.name + "?id=" + item._id);
//                 }}
//               >
//                 Detail{" "}
//               </button> */
// }
