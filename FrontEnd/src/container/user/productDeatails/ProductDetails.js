// import axios from "axios";
// import React, { useEffect, useState } from "react";
// import { useLocation, useNavigate } from "react-router-dom";
// import Header from "../../../component/Header";

// function useQuery() {
//   const { search } = useLocation();
//   return React.useMemo(() => {
//     new URLSearchParams(search), [search];
//   });
// }

// function ProductDetail() {
//   const query = useQuery();
//   const navigate = useNavigate();
//   const [preDet, setPrdDet] = useState(null);

//   function getProductDetail() {
//     axios
//       .get("http://localhost:8081/productDetails?id=" + query.get("id"))
//       .then((d) => {
//         setPrdDet(d.data.proData);
//       })
//       .catch((e) => {
//         alert("unable To Access APi!!!");
//       });
//   }
//   useEffect(() => {
//     getProductDetail();
//   }, []);
//   function renderImages() {
//     return preDet?.images.map((item) => {
//       return (
//         <img
//           src={"http://localhost:8081/" + item}
//           height="150px"
//           width="150px"
//         />
//       );
//     });
//   }
//   return (
//     <div>
//       <Header />
//       <div className="row p-2 m-2">
//         <div className="card mx-auto">
//           <div style={{ display: "flex", msFlexDirection: "row" }}>
//             {renderImages()}
//           </div>
//           <div className="card-body">
//             <h2 className="card-title">Product Name : {preDet?.name}</h2>
//             <h2 className="card-title">
//               Product Description : {preDet?.Description}
//             </h2>
//             <h2 className="card-title">Product Prise : {preDet?.Prise}</h2>
//             <h2 className="card-title">
//               Qty : <input type="number" value={prdDet?.qty} />
//             </h2>
//             <a href="#" className="btn btn-primary text-white">
//               Add To Cart
//             </a>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// function ProductDetails() {
//   return (
//     <>
//       <h2>ProductDetails</h2>
//     </>
//   );
// }

// export default ProductDetails;

// import axios from "axios";
// import React, { useEffect, useState, useMemo } from "react";
// import { useLocation } from "react-router-dom";
// import Header from "../../../component/Header";
// function useQuery() {
//   const { search } = useLocation();
//   return useMemo(() => new URLSearchParams(search), [search]);
// }
// function ProductDetail() {
//   const query = useQuery();
//   const [preDet, setPrdDet] = useState(null);
//   const [qty, setQty] = useState(1);
//   useEffect(() => {
//     axios
//       .get("http://localhost:8081/productDetails?id=" + query.get("id"))
//       .then((res) => {
//         setPrdDet(res.data.proData);
//         setQty(res.data.proData.qty || 1);
//       });
//   }, []);
//   const totalPrice = preDet ? Number(preDet.prise) * Number(qty) : 0;
//   function handleQtyChange(e) {
//     let value = Number(e.target.value);
//     if (value < 1) value = 1;
//     if (value > preDet.qty) value = preDet.qty;
//     setQty(value);
//   }
//   return (
//     <div>
//       <Header />
//       <div className="border container my-5 ">
//         <div className="card shadow-lg border-0 p-4">
//           {/* Images */}
//           <div className="d-flex justify-content-center mb-4">
//             {preDet?.images?.map((img, i) => (
//               <img
//                 src={"http://localhost:8081/" + img}
//                 className="product-img"
//                 alt="product"
//               />
//             ))}
//           </div>
//           {/* Details */}
//           <div className="text-center">
//             <h4>Product Name : {preDet?.name}</h4>
//             <h5>Description : {preDet?.description}</h5>
//             <h3 className="text-success fw-bold mt-3">
//               Price :&nbsp;₹ {totalPrice}
//             </h3>
//             {/* Qty with stock limit */}
//             <div className="d-flex justify-content-center align-items-center mt-3">
//               <span className="me-2 fw-semibold">
//                 <b>Qty</b> : &nbsp;
//               </span>
//               <input
//                 type="number"
//                 min="1"
//                 max={preDet?.qty}
//                 value={qty}
//                 onChange={handleQtyChange}
//                 className="qty-input"
//               />
//             </div>
//             <small className="text-muted">
//               <b>Available Stock: {preDet?.qty} </b>
//             </small>
//             <br />
//             <button className="btn btn-primary btn-lg mt-4 px-5">
//               🛒 Add To Cart
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default ProductDetail;

import axios from "axios";
import React, { useEffect, useState, useMemo } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import Header from "../../../component/Header";
import ROUTES from "../../../navigation/Routes";
import { useCart } from "../../../context/CartContext"; // ✅ NEW

function useQuery() {
  const { search } = useLocation();
  return useMemo(() => new URLSearchParams(search), [search]);
}

function ProductDetail() {
  const query = useQuery();
  const navigate = useNavigate();
  const { addToCart } = useCart(); // ✅

  const [preDet, setPrdDet] = useState(null);
  const [qty, setQty] = useState(1);

  useEffect(() => {
    axios
      .get("http://localhost:8081/productDetails?id=" + query.get("id"))
      .then((res) => {
        setPrdDet(res.data.proData);
        setQty(1);
      })
      .catch(() => {
        alert("Failed to load product");
      });
  }, []);

  const totalPrice = preDet ? preDet.prise * qty : 0;

  function handleQtyChange(e) {
    let value = Number(e.target.value);
    if (value < 1) value = 1;
    if (preDet && value > preDet.qty) value = preDet.qty;
    setQty(value);
  }

  // ✅ ADD TO CART (GLOBAL)
  function handleAddToCart() {
    if (!preDet) return;

    addToCart(preDet, qty); // ✅ global cart
    navigate(ROUTES.home.name); // ✅ Add more products
  }

  return (
    <>
      <Header />

      <div className="container my-5">
        <div className="card shadow-lg border-0 p-4">
          {/* Images */}
          <div className="d-flex justify-content-center mb-4">
            {preDet?.images?.map((img, i) => (
              <img
                key={i}
                src={"http://localhost:8081/" + img}
                className="product-img mx-2"
                alt="product"
                style={{ height: "120px" }}
              />
            ))}
          </div>

          {/* Details */}
          <div className="text-center">
            <h4>{preDet?.name}</h4>
            <p className="text-muted">{preDet?.description}</p>

            <h3 className="text-success">₹ {totalPrice}</h3>

            <div className="d-flex justify-content-center align-items-center mt-3">
              <b className="me-2">Qty:</b>
              <input
                type="number"
                min="1"
                max={preDet?.qty}
                value={qty}
                onChange={handleQtyChange}
                disabled={!preDet}
                className="form-control w-25 text-center"
              />
            </div>

            <button
              className="btn btn-primary btn-lg mt-4 px-5"
              onClick={handleAddToCart}
              disabled={!preDet}
            >
              🛒 Add To Cart
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default ProductDetail;
