import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import axios from "axios";

function CheckOut() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const [user, setUser] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("");
  const [loading, setLoading] = useState(true);

  // ✅ Hooks always at top
  useEffect(() => {
    if (!state) return;

    const userId = localStorage.getItem("id");

    if (!userId) {
      alert("Please login first");
      navigate("/");
      return;
    }

    axios
      .get(`http://localhost:8081/api/users/${userId}`)
      .then((res) => {
        setUser(res.data);
        setLoading(false);
      })
      .catch(() => {
        alert("Failed to load user data");
        navigate("/");
      });
  }, [state, navigate]);

  // ❌ Direct URL protection
  if (!state) {
    return (
      <div className="container text-center mt-5">
        <h5>No product selected</h5>
        <button
          className="btn btn-outline-dark mt-3"
          onClick={() => navigate("/")}
        >
          Back to Home
        </button>
      </div>
    );
  }

  const { product, qty } = state;
  const subtotal = product.prise * qty;

  function placeOrder() {
    if (!paymentMethod) return;

    navigate("/verify-order", {
      state: {
        product,
        qty,
        user,
        total: subtotal,
        paymentMethod,
      },
    });
  }

  // ⏳ Loading state
  if (loading) {
    return (
      <div className="container text-center mt-5">
        <h5>Loading checkout...</h5>
      </div>
    );
  }

  return (
    <div className="container my-5" style={{ maxWidth: "1100px" }}>
      <div className="row g-5">
        {/* LEFT */}
        <div className="col-md-7">
          {/* PRODUCT */}
          <div className="mb-5">
            <h6 className="text-uppercase text-muted mb-3">
              <b>Product</b>
            </h6>
            <hr />
            <div className="d-flex align-items-center">
              <img
                src={`http://localhost:8081/${product.images?.[0]}`}
                alt={product.name}
                style={{
                  width: "90px",
                  height: "90px",
                  objectFit: "cover",
                  borderRadius: "8px",
                  border: "1px solid #eee",
                }}
              />
              <div className="ms-4">
                <h6>
                  <b>{product.name}</b>
                </h6>
                <p>
                  ₹{product.prise} × {qty}
                </p>
                <strong>₹{subtotal}</strong>
              </div>
            </div>
          </div>

          {/* ================= CUSTOMER (FIXED LAYOUT ONLY) ================= */}
          <div className="mb-5">
            <h6 className="text-uppercase text-muted mb-3">
              <b>Customer</b>
            </h6>
            <hr />

            <div className="row">
              <div className="col-md-6 mb-3">
                <small>Name</small>
                <div>{user.name}</div>
              </div>

              <div className="col-md-6 mb-3">
                <small>Email</small>
                <div>{user.email}</div>
              </div>

              <div className="col-md-6 mb-3">
                <small>Phone</small>
                <div>{user.phone}</div>
              </div>

              <div className="col-md-6 mb-3">
                <small>Address</small>
                <div>{user.address}</div>
              </div>
            </div>
          </div>
          {/* ================= END CUSTOMER ================= */}

          {/* PAYMENT */}
          <div>
            <h6 className="text-uppercase text-muted mb-3">
              <b>Payment Method</b>
            </h6>
            <hr />

            {[
              { id: "CARD", label: "Credit / Debit Card" },
              { id: "QPAY", label: "UPI / Wallet / QPay" },
              { id: "COD", label: "Cash on Delivery" },
            ].map((p) => (
              <div
                key={p.id}
                onClick={() => setPaymentMethod(p.id)}
                style={{
                  border:
                    paymentMethod === p.id
                      ? "2px solid #000"
                      : "1px solid #ddd",
                  borderRadius: "8px",
                  padding: "14px",
                  marginBottom: "12px",
                  cursor: "pointer",
                }}
              >
                <input
                  type="radio"
                  checked={paymentMethod === p.id}
                  readOnly
                  className="me-2"
                />
                {p.label}
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT */}
        <div className="col-md-5">
          <div
            style={{
              border: "1px solid #eee",
              borderRadius: "10px",
              padding: "24px",
            }}
          >
            <h6 className="mb-4">Order Summary</h6>

            <div className="d-flex justify-content-between">
              <span>Total</span>
              <strong>₹{subtotal}</strong>
            </div>

            <button
              className="btn btn-dark w-100 mt-4"
              disabled={!paymentMethod}
              onClick={placeOrder}
            >
              Place Order
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CheckOut;
