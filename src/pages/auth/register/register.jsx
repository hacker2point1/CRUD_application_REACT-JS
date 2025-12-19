import React, { useState } from "react";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import "../register/register.css";
import { useNavigate } from "react-router-dom";

import { yupResolver } from "@hookform/resolvers/yup";
// import axios from "axios";
import { endPoints } from "../../../../api/endPoint/endPoint";
import AxiosInstance from "../../../../api/axios/axios";
// import AxiosInstance from "../../../../api/axios/axios";

const schema = yup.object().shape({
  name: yup.string().required("Please provide first name"),
  // last_name: yup.string().required("Please provide last name"),
  email: yup
    .string()
    .email("Please provide valid email address")
    .required("Please enter email to sign up"),
  password: yup
    .string()
    .min(6, "password must be at least 6 characters")
    .max(20, "password cannot exceed 20 characters")
    // .matches(/[A-Z]/, 'Password must contain at least one uppercase letter') //extra
    // .matches(/[0-9]/, 'Password must contain at least one number') //extra
    .required("password is required"),
  confirmPassword: yup
    .string()
    .min(6, "Confirm Password must be at least 6 characters")
    .max(20, "Confirm password cannot exceed 20 characters")
    .oneOf([yup.ref("password"), null], "Passwords must match")
    .required("Password is required"),
  profileImage: yup
    .mixed()
    .required("Image is required")
    .test(
      "fileExist",
      "Please select an image",
      (value) => value && value.length > 0
    )
    .test("fileType", "Unsupported file format", (value) =>
      value && value.length > 0
        ? ["image/jpeg", "image/jpg", "image/gif"].includes(value[0].type)
        : false
    ),
  address: yup.string().required(),
});
export default function Register() {
  const [img, setImg] = useState();
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const imageChange = (e) => {
    const file = e.target.files[0];

    if (file && file.type.startsWith("image/")) {
      setImg(file);
      setValue("profile_pic", file);
      clearErrors("profileImage", file);
    } else {
      alert("please upload your img file");
    }
  };

  const handleClick = async (data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    // formData.append("last_name", data.last_name);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("confirmPassword", data.password);
    formData.append("profileImage", img);
    formData.append("address", data.address);
    try {
      const response = await AxiosInstance.post(
        endPoints.auth.signUp,
        formData
      );
      if (response.data.status == true) {
        alert(response.data.message);

        const userId = response.data.user?.id;
        const userEmail = response.data.user?.email;
        const token = response.data.token;

        if (userId && userEmail) {
          localStorage.setItem("userId", userId);
          localStorage.setItem("email", userEmail);
          if (token) localStorage.setItem("token", token);

          console.log("Saved to localStorage:", {
            // userId: localStorage.getItem("userId"),
            // email: localStorage.getItem("email"),
            // token: localStorage.getItem("token"),
          });

          formData.delete; 
          setImg(null); 
          
          // Navigate to OTP page
          navigate('/auth/verify-otp');
        } else {
          console.warn("userId or email missing in response:", response.data);
        }
      } else {
        alert(response.data.message);
        
      }
    } catch {
      alert("email is already registered");
    }
  };

  //to navigate login page
  const navigate = useNavigate()
  // const handleButtonClick = ()=>{
  //   navigate('/auth/verify-otp')
  // }

  return (
    <>
    <h1>SignUp</h1>
      <div className="sign-up-container">
        <div className="sign-up">
          <form
            onSubmit={handleSubmit(handleClick)}
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexDirection: "column",
              gap: "5px",
            }}
          >
            <label className="label-style">Name</label>
            <input placeholder="eg. suryadeb" {...register("name")} />
            {errors.name && (
              <span style={{ color: "red" }}>{errors.name.message}</span>
            )}
            {/* <label>Last Name</label>
          <input placeholder="eg. manna" {...register("last_name")} />
          {errors.last_name && (
            <span style={{ color: "red" }}>{errors.last_name.message}</span>
          )} */}
            <label className="label-style">Email</label>
            <input placeholder="eg. xyz@mail.com" {...register("email")} />
            {errors.email && (
              <span style={{ color: "red" }}>{errors.email.message}</span>
            )}
            <label className="label-style">Password</label>
            <input
              placeholder="eg. 12345678"
              {...register("password", { required: true })}
            />
            {errors.password && (
              <span style={{ color: "red" }}>{errors.password.message}</span>
            )}
            <label className="label-style">Confirm Password </label>
            <input
              placeholder="eg. 12345678"
              {...register("confirmPassword", { required: true })}
            />
            {errors.password && (
              <span style={{ color: "red" }}>
                {errors.confirmPassword.message}
              </span>
            )}
            <label className="label-style">Address</label>
            <input
              placeholder="address"
              {...register("address", { required: true })}
            />
            <label className="label-style">File</label>
            <input
              type="file"
              placeholder="please select a file to upload"
              {...register("profileImage")}
              onChange={imageChange}
            />
            <div>
              {img && (
                <div className="mb-2">
                  <img
                    src={URL.createObjectURL(img)}
                    alt="Preview"
                    className="h-44 w-auto rounded-lg shadow-md"
                  />
                </div>
              )}

              {errors.profileImage && (
                <span style={{ color: "red" }}>
                  {errors.profileImage.message}
                </span>
              )}
            </div>

            {/* api handelling div */}

            <input type="submit"  className="input-button"/>
            {/* <button onClick={handleButtonClick}>
              VERIFY OTP
            </button> */}
          </form>
        </div>
      </div>
    </>
  );
}
