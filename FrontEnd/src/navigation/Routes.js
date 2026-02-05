// import { Component } from "react";
// import About from "../container/about/About";
// import Contact from "../container/contact/Contact";
// import Login from "../container/login/Login";
// import Register from "../container/register/Register";
// import Support from "../container/support/Support";
// import Home from "../container/user/home/Home";
// import ProductDetails from "../container/user/productDeatails/ProductDetails";
// import UserDepartment from "../container/user/userDepartment/UserDepartment";
// import UserProduct from "../container/user/userProduct/UserProduct";
// import Department from "../container/admin/department/Department";
// import Product from "../container/admin/product/Product";
// import University from "../container/admin/university/University";

// const ROUTES = {
//   about: {
//     name: "/about",
//     Component: <About />,
//   },
//   contact: {
//     name: "/contact",
//     Component: <Contact />,
//   },
//   login: {
//     name: "/login",
//     Component: <Login />,
//   },
//   register: {
//     name: "/register",
//     Component: <Register />,
//   },
//   support: {
//     name: "/support",
//     Component: <Support />,
//   },
//   home: {
//     name: "/",
//     Component: <Home />,
//   },
//   productDetails: {
//     name: "/productDetails",
//     Component: <ProductDetails />,
//   },
//   userDepartment: {
//     name: "/userDepartment",
//     Component: <UserDepartment />,
//   },
//   userProduct: {
//     name: "/userProduct",
//     Component: <UserProduct />,
//   },
//   department: {
//     name: "/department",
//     Component: <Department />,
//   },
//   product: {
//     name: "/product",
//     Component: <Product />,
//   },
//   university: {
//     name: "/university",
//     Component: <University />,
//   },
// };
// export default ROUTES;

import About from "../container/about/About";
import Contact from "../container/contact/Contact";
import Login from "../container/login/Login";
import Register from "../container/register/Register";
import Support from "../container/support/Support";

import Home from "../container/user/home/Home";
import ProductDetails from "../container/user/productDeatails/ProductDetails";
import UserDepartment from "../container/user/userDepartment/UserDepartment";
import UserProduct from "../container/user/userProduct/UserProduct";

import Department from "../container/admin/department/Department";
import Product from "../container/admin/product/Product";
import University from "../container/admin/university/University";
import Cart from "../container/user/cart/Cart";
import Checkout from "../container/checkout/Checkout";
import { Component } from "react";

const ROUTES = {
  about: {
    name: "/about",
    Component: <About />,
  },
  contact: {
    name: "/contact",
    Component: <Contact />,
  },
  login: {
    name: "/login",
    Component: <Login />,
  },
  register: {
    name: "/register",
    Component: <Register />,
  },
  support: {
    name: "/support",
    Component: <Support />,
  },

  Checkout: {
    name: "/checkout",
    Component: <Checkout />,
  },

  home: {
    name: "/",
    Component: <Home />,
  },
  productDetails: {
    name: "/productDetails",
    Component: <ProductDetails />,
  },
  userDepartment: {
    name: "/userDepartment",
    Component: <UserDepartment />,
  },
  userProduct: {
    name: "/userProduct",
    Component: <UserProduct />,
  },

  cart: {
    name: "/cart",
    Component: <Cart />,
  },

  // 🔐 ADMIN ROUTES
  department: {
    name: "/department",
    Component: <Department />,
  },
  product: {
    name: "/product",
    Component: <Product />,
  },
  university: {
    name: "/university",
    Component: <University />,
  },
};

export default ROUTES;
