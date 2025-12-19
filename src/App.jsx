import { Component, useState } from "react";

import { BrowserRouter, Routes, Route, Navigate, data } from "react-router-dom";
import "./App.css";
import Login from "./pages/auth/login/login";
import Register from "./pages/auth/register/register";
import ProfileDetails from "./pages/auth/profileDetails/profileDetails";
import OtpVerify from "./pages/otp/otp";
import CreateProduct from "./pages/product/createProduct/createProduct";
import ShowProducts from "./pages/product/showProduct/showProducts";
import ResetPassword from "./pages/auth/resetPassword/resetPassword";
import ResetEmail from "./pages/auth/forgetPassword/resetEmail";
import ResetLink from "./pages/auth/forgetPassword/resetLink";
import UpdateProduct from "./pages/product/updateProduct/updateProduct";

function Private({ children }) {
  const token =
    localStorage.getItem("token") || sessionStorage.getItem("token");
  return token != null || token != undefined ? (
    children
  ) : (
    <>
      <Navigate to={"/"} />
      {alert("Login First")}
    </>
  );
}

function App() {
  const publicRoute = [
    {
      path: `/`,
      component: <Login />,
    },
    {
      path: `/auth/register`,
      component: <Register />,
    },
    {
      path: `/auth/profile`,
      component: <ProfileDetails />,
    },
    {
      path: `/auth/verify-otp`,
      component: <OtpVerify />,
    },
    {
      path: `/auth/update-password`,
      component: <ResetPassword />,
    },
    {
      path: `/auth/reset-password`,
      component: <ResetEmail />,
    },
    {
      path: `/auth/reset-password/:userId/:token`,
      component: <ResetLink />,
    },
  ];

  const privateRoute = [
    {
      path: `/product/create`,
      component: <CreateProduct />,
    },
    { path: `/api/post/list`,
      component: <ShowProducts /> },
    {
      path: `/api/post/updateData/:id`,
      component: <UpdateProduct />,
    },
  ];

  return (
    <>
      <BrowserRouter>
        <Routes>
          {publicRoute.map((item) => {
            return <Route path={item.path} element={item.component} />;
          })}

          {privateRoute.map((item) => {
            return (
              <Route
                path={item.path}
                element={<Private>{item.component}</Private>}
              />
            );
          })}
        </Routes>
      </BrowserRouter>
    </>
  );
}

export default App;
