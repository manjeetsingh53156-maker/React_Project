import React, { useEffect, useState } from "react";
import Header from "../../../component/Header";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import ROUTES from "../../../navigation/Routes";
function Home() {
  const [university, setUniversites] = useState(null);
  const navigate = useNavigate();
  function getUniversities() {
    axios
      .get("http://localhost:8081/university")
      .then((d) => {
        setUniversites(d.data.univData);
      })
      .catch((e) => {
        alert("Unable To Access API");
      });
  }
  useEffect(() => {
    getUniversities();
  }, []);
  function renderUniversity() {
    return university?.map((item) => {
      return (
        <div className="col-3">
          <div
            class="card text-center mx-auto
           text-center h-100"
          >
            <div class="card-header bg-info text-white fs-9">
              <b>University's</b>
            </div>
            <img
              class="card-img-top"
              src={"http://localhost:8081/" + item.image}
              alt="Card image cap"
              height="250"
              width="200"
            />
            <div class="card-body">
              <h5 class="card-title">{item.name}</h5>
            </div>
            <div class="card-footer text-muted">
              <button
                className="btn btn-info"
                onClick={() => {
                  navigate(ROUTES.userDepartment.name + "?id=" + item._id);
                }}
              >
                Detail{" "}
              </button>
            </div>
          </div>
        </div>
      );
    });
  }
  return (
    <>
      <Header />
      <div className="row border p-2 m-2">{renderUniversity()}</div>
    </>
  );
}
export default Home;
