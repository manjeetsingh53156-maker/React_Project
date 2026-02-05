// import { Link, useNavigate } from "react-router-dom";
// import ROUTES from "../navigation/Routes";

// function Header() {
//   const navigate = useNavigate();
//   //  Login check
//   const userId = localStorage.getItem("id");
//   const username = localStorage.getItem("username");
//   //  Logout function
//   function logout() {
//     localStorage.clear();
//     navigate(ROUTES.home.name);
//   }

//   return (
//     <>
//       <nav className="navbar navbar-expand-lg navbar-light bg-info">
//         <Link className="navbar-brand" to="/">
//           Navbar
//         </Link>

//         <button
//           className="navbar-toggler"
//           type="button"
//           data-toggle="collapse"
//           data-target="#navbarSupportedContent"
//           aria-controls="navbarSupportedContent"
//           aria-expanded="false"
//           aria-label="Toggle navigation"
//         >
//           <span className="navbar-toggler-icon"></span>
//         </button>

//         <div className="collapse navbar-collapse" id="navbarSupportedContent">
//           <ul className="navbar-nav mr-auto">
//             <li className="nav-item active">
//               <Link className="nav-link" to="/">
//                 Home
//               </Link>
//             </li>

//             <li className="nav-item active">
//               <Link className="nav-link" to="/about">
//                 About
//               </Link>
//             </li>

//             <li className="nav-item active">
//               <Link className="nav-link" to="/university">
//                 University
//               </Link>
//             </li>
//           </ul>

//           {/* RIGHT SIDE BUTTONS */}
//           <div className="form-inline my-2 my-lg-0">
//             {userId ? (
//               <>
//                 <span className="me-3 fw-bold text-dark">
//                   <b>{username}</b> &nbsp;&nbsp;
//                 </span>
//                 <button className="btn btn-outline-dark" onClick={logout}>
//                   Logout
//                 </button>
//               </>
//             ) : (
//               <>
//                 <Link className="btn btn-outline-dark" to="/register">
//                   Register
//                 </Link>
//                 &nbsp;&nbsp;
//                 <Link className="btn btn-outline-dark" to="/login">
//                   Login
//                 </Link>
//               </>
//             )}
//           </div>
//         </div>
//       </nav>
//     </>
//   );
// }
// export default Header;

import { Link, useNavigate } from "react-router-dom";
import ROUTES from "../navigation/Routes";
import { useCart } from "../context/CartContext";

function Header() {
  const navigate = useNavigate();
  const { cart } = useCart();

  const userId = localStorage.getItem("id");
  const username = localStorage.getItem("username");

  function logout() {
    localStorage.clear();
    navigate(ROUTES.home.name);
  }

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-info px-4">
      {/* LOGO */}
      <Link className="navbar-brand fw-bold text-white" to="/">
        MyStore
      </Link>

      {/* TOGGLER */}
      <button
        className="navbar-toggler"
        type="button"
        data-bs-toggle="collapse"
        data-bs-target="#navbarNav"
      >
        <span className="navbar-toggler-icon"></span>
      </button>

      <div className="collapse navbar-collapse" id="navbarNav">
        {/* ✅ LEFT MENU (IMPORTANT FIX HERE) */}
        <ul className="navbar-nav me-auto">
          <li className="nav-item">
            <Link className="nav-link text-white" to="/">
              Home
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white" to="/about">
              About
            </Link>
          </li>

          <li className="nav-item">
            <Link className="nav-link text-white" to="/university">
              University
            </Link>
          </li>
        </ul>

        {/* ✅ RIGHT SIDE */}
        <div className="d-flex align-items-center gap-3">
          {/* CART ICON */}
          <Link
            to="/cart"
            className="position-relative text-white"
            style={{ fontSize: "22px" }}
          >
            🛒
            {cart.length > 0 && (
              <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
                {cart.length}
              </span>
            )}
          </Link>
          &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;
          {/* AUTH */}
          {userId ? (
            <>
              <span className="fw-bold text-white">{username}</span>
              <button className="btn btn-outline-light btn-sm" onClick={logout}>
                Logout
              </button>
            </>
          ) : (
            <>
              <Link className="btn btn-outline-light btn-sm" to="/login">
                Login
              </Link>{" "}
              &nbsp;&nbsp;
              <Link className="btn btn-outline-light btn-sm" to="/register">
                Register
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Header;
