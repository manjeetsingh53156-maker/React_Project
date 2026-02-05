// import React from "react";
// import { BrowserRouter, Routes, Route } from "react-router-dom";
// import ROUTES from "./Routes";

// function Navigation() {
//   return (
//     <>
//       <BrowserRouter>
//         <Routes>
//           <Route path={ROUTES.about.name} element={ROUTES.about.Component} />
//           <Route
//             path={ROUTES.contact.name}
//             element={ROUTES.contact.Component}
//           />
//           <Route path={ROUTES.login.name} element={ROUTES.login.Component} />
//           <Route
//             path={ROUTES.register.name}
//             element={ROUTES.register.Component}
//           />
//           <Route
//             path={ROUTES.support.name}
//             element={ROUTES.support.Component}
//           />
//           <Route
//             path={ROUTES.department.name}
//             element={ROUTES.department.Component}
//           />
//           <Route
//             path={ROUTES.product.name}
//             element={ROUTES.product.Component}
//           />
//           <Route
//             path={ROUTES.university.name}
//             element={ROUTES.university.Component}
//           />
//           <Route path={ROUTES.home.name} element={ROUTES.home.Component} />
//           <Route
//             path={ROUTES.productDetails.name}
//             element={ROUTES.productDetails.Component}
//           />
//           <Route
//             path={ROUTES.userDepartment.name}
//             element={ROUTES.userDepartment.Component}
//           />
//           <Route
//             path={ROUTES.userProduct.name}
//             element={ROUTES.userProduct.Component}
//           />
//         </Routes>
//       </BrowserRouter>
//     </>
//   );
// }
// export default Navigation;

import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import ROUTES from "./Routes";

function Navigation() {
  return (
    <BrowserRouter>
      <Routes>
        {/* ---------- PUBLIC PAGES ---------- */}
        <Route path={ROUTES.home.name} element={ROUTES.home.Component} />
        <Route path={ROUTES.about.name} element={ROUTES.about.Component} />
        <Route path={ROUTES.contact.name} element={ROUTES.contact.Component} />
        <Route path={ROUTES.login.name} element={ROUTES.login.Component} />
        <Route
          path={ROUTES.register.name}
          element={ROUTES.register.Component}
        />
        <Route path={ROUTES.support.name} element={ROUTES.support.Component} />

        {/* ---------- USER PAGES ---------- */}
        <Route
          path={ROUTES.productDetails.name}
          element={ROUTES.productDetails.Component}
        />
        <Route
          path={ROUTES.userDepartment.name}
          element={ROUTES.userDepartment.Component}
        />
        <Route
          path={ROUTES.userProduct.name}
          element={ROUTES.userProduct.Component}
        />
        <Route
          path={ROUTES.Checkout.name}
          element={ROUTES.Checkout.Component}
        />
        {/* ---------- CART ---------- */}

        {/* ⚠️ Cart route (must exist for navbar cart icon) */}
        {ROUTES.cart && (
          <Route path={ROUTES.cart.name} element={ROUTES.cart.Component} />
        )}

        {/* ---------- ADMIN PAGES ---------- */}
        <Route
          path={ROUTES.department.name}
          element={ROUTES.department.Component}
        />
        <Route path={ROUTES.product.name} element={ROUTES.product.Component} />
        <Route
          path={ROUTES.university.name}
          element={ROUTES.university.Component}
        />
      </Routes>
    </BrowserRouter>
  );
}

export default Navigation;
