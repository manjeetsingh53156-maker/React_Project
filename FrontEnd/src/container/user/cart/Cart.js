// import React from "react";
// import { useNavigate } from "react-router-dom";
// import { useCart } from "../../../context/CartContext";
// import Header from "../../../component/Header";

// function Cart() {
//   const { cart, updateQty, removeFromCart } = useCart();
//   const navigate = useNavigate();

//   const total = cart.reduce((sum, p) => sum + p.prise * p.qty, 0);

//   if (cart.length === 0) {
//     return (
//       <>
//         <Header />
//         <div className="container text-center mt-5">
//           <h4>Your cart is empty 🛒</h4>
//           <button
//             className="btn btn-primary mt-3"
//             onClick={() => navigate("/")}
//           >
//             Continue Shopping
//           </button>
//         </div>
//       </>
//     );
//   }

//   return (
//     <>
//       <Header />

//       <div className="container my-5">
//         <div className="row g-4">
//           {/* LEFT – CART ITEMS */}
//           <div className="col-md-8">
//             {cart.map((p) => (
//               <div key={p._id} className="card shadow-sm mb-4">
//                 <div className="card-body">
//                   <div className="row align-items-center">
//                     {/* IMAGE */}
//                     <div className="col-md-3 text-center">
//                       <img
//                         src={`http://localhost:8081/${p.images?.[0]}`}
//                         alt={p.name}
//                         className="img-fluid rounded"
//                         style={{ maxHeight: "120px" }}
//                       />
//                     </div>

//                     {/* DETAILS */}
//                     <div className="col-md-5">
//                       <h5 className="mb-1">{p.name}</h5>
//                       <p className="text-muted mb-1">Price: ₹ {p.prise}</p>
//                       <small className="text-muted">
//                         Stock Available: {p.stock}
//                       </small>
//                     </div>

//                     {/* QTY CONTROLS */}
//                     <div className="col-md-2 text-center">
//                       <div className="btn-group">
//                         <button
//                           className="btn btn-outline-secondary"
//                           onClick={() => updateQty(p._id, p.qty - 1)}
//                           disabled={p.qty <= 1}
//                         >
//                           −
//                         </button>

//                         <span className="btn btn-light">{p.qty}</span>

//                         <button
//                           className="btn btn-outline-secondary"
//                           onClick={() => updateQty(p._id, p.qty + 1)}
//                           disabled={p.qty >= p.stock}
//                         >
//                           +
//                         </button>
//                       </div>
//                     </div>

//                     {/* PRICE + DELETE */}
//                     <div className="col-md-2 text-end">
//                       <h6 className="text-success">₹ {p.prise * p.qty}</h6>
//                       <button
//                         className="btn btn-sm btn-danger mt-2"
//                         onClick={() => removeFromCart(p._id)}
//                       >
//                         ❌ Remove
//                       </button>
//                     </div>
//                   </div>
//                 </div>
//               </div>
//             ))}
//           </div>

//           {/* RIGHT – SUMMARY */}
//           <div className="col-md-4">
//             <div className="card shadow-lg border-0">
//               <div className="card-header bg-dark text-white text-center">
//                 <h5 className="mb-0">Order Summary</h5>
//               </div>
//               <div className="card-body">
//                 <div className="d-flex justify-content-between mb-2">
//                   <span>Subtotal</span>
//                   <span>₹ {total}</span>
//                 </div>

//                 <div className="d-flex justify-content-between mb-2">
//                   <span>Shipping</span>
//                   <span className="text-success">Free</span>
//                 </div>

//                 <hr />

//                 <div className="d-flex justify-content-between fw-bold fs-5">
//                   <span>Total</span>
//                   <span className="text-success">₹ {total}</span>
//                 </div>

//                 <button
//                   className="btn btn-success w-100 mt-4 py-2"
//                   onClick={() => navigate("/checkout")}
//                 >
//                   💳 Proceed To Payment
//                 </button>

//                 <p
//                   className="text-muted text-center mt-3 mb-0"
//                   style={{ fontSize: "13px" }}
//                 >
//                   Secure & trusted payments
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </>
//   );
// }

// export default Cart;

import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../../../context/CartContext";
import Header from "../../../component/Header";

function Cart() {
  const { cart, updateQty, removeFromCart } = useCart();
  const navigate = useNavigate();

  // ✅ TEMP USER (later backend se aayega)
  const user = {
    name: "Harpreet Singh",
    email: "harpreet123@gmail.com",
  };

  const total = cart.reduce((sum, p) => sum + p.prise * p.qty, 0);

  // 🟡 Empty cart case
  if (cart.length === 0) {
    return (
      <>
        <Header />
        <div className="container text-center mt-5">
          <h4>Your cart is empty 🛒</h4>
          <button
            className="btn btn-primary mt-3"
            onClick={() => navigate("/")}
          >
            Continue Shopping
          </button>
        </div>
      </>
    );
  }

  // ✅ FIXED CHECKOUT HANDLER
  function goToCheckout() {
    navigate("/checkout", {
      state: {
        product: cart[0], // current checkout single item
        qty: cart[0].qty,
        user: user,
      },
    });
  }

  return (
    <>
      <Header />

      <div className="container my-5">
        <div className="row g-4">
          {/* LEFT – CART ITEMS */}
          <div className="col-md-8">
            {cart.map((p) => (
              <div key={p._id} className="card shadow-sm mb-4">
                <div className="card-body">
                  <div className="row align-items-center">
                    {/* IMAGE */}
                    <div className="col-md-3 text-center">
                      <img
                        src={`http://localhost:8081/${p.images?.[0]}`}
                        alt={p.name}
                        className="img-fluid rounded"
                        style={{ maxHeight: "120px" }}
                      />
                    </div>

                    {/* DETAILS */}
                    <div className="col-md-5">
                      <h5 className="mb-1">{p.name}</h5>
                      <p className="text-muted mb-1">Price: ₹ {p.prise}</p>
                      <small className="text-muted">
                        Stock Available: {p.stock}
                      </small>
                    </div>

                    {/* QTY CONTROLS */}
                    <div className="col-md-2 text-center">
                      <div className="btn-group">
                        <button
                          className="btn btn-outline-secondary"
                          onClick={() => updateQty(p._id, p.qty - 1)}
                          disabled={p.qty <= 1}
                        >
                          −
                        </button>

                        <span className="btn btn-light">{p.qty}</span>

                        <button
                          className="btn btn-outline-secondary"
                          onClick={() => updateQty(p._id, p.qty + 1)}
                          disabled={p.qty >= p.stock}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* PRICE + DELETE */}
                    <div className="col-md-2 text-end">
                      <h6 className="text-success">₹ {p.prise * p.qty}</h6>
                      <button
                        className="btn btn-sm btn-danger mt-2"
                        onClick={() => removeFromCart(p._id)}
                      >
                        ❌ Remove
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT – SUMMARY */}
          <div className="col-md-4">
            <div className="card shadow-lg border-0">
              <div className="card-header bg-dark text-white text-center">
                <h5 className="mb-0">Order Summary</h5>
              </div>

              <div className="card-body">
                <div className="d-flex justify-content-between mb-2">
                  <span>Subtotal</span>
                  <span>₹ {total}</span>
                </div>

                <div className="d-flex justify-content-between mb-2">
                  <span>Shipping</span>
                  <span className="text-success">Free</span>
                </div>

                <hr />

                <div className="d-flex justify-content-between fw-bold fs-5">
                  <span>Total</span>
                  <span className="text-success">₹ {total}</span>
                </div>

                {/* ✅ FIXED BUTTON */}
                <button
                  className="btn btn-success w-100 mt-4 py-2"
                  onClick={goToCheckout}
                >
                  💳 Proceed To Payment
                </button>

                <p
                  className="text-muted text-center mt-3 mb-0"
                  style={{ fontSize: "13px" }}
                >
                  Secure & trusted payments
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default Cart;
