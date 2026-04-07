import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import AxiosInstance from "../../../../api/axios/axios";
import { endPoints } from "../../../../api/endPoint/endPoint";
import { Link, useNavigate } from "react-router-dom";
import styles from "./Login.module.css";

const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "password must be at least 6 characters")
    .max(20, "password cannot exceed 20 characters")
    .required("password is required"),
});

export default function Login() {
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const navigate = useNavigate();

  const onSubmit = async (data) => {
    const loginData = {
      email: data.email,
      password: data.password,
    };

    try {
      setLoading(true);

      const response = await AxiosInstance.post(
        endPoints.auth.signIn,
        loginData
      );

      if (response.data.status === true) {
        alert(response.data.message);
        
        // Save user data to localStorage
        const userId = response.data.user?.id || response.data.userId;
        const token = response.data.token;
        
        if (userId) localStorage.setItem("userId", userId);
        if (token) localStorage.setItem("token", token);
        
        navigate("/product/create");
      } else {
        alert(response.data.message);
      }
    } catch {
      alert("Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  const handleOnClickReset = () => {
    navigate("/auth/reset-password");
  };

  const handleToRegister = () => {
    navigate("/auth/register");
  };

  return (
    <div className={styles.mainContainer}>
      {/* Left Image */}
      <div className={styles.imageSection}>
        <img
          src="https://images.unsplash.com/photo-1556745757-8d76bdb6984b"
          alt="login"
        />
      </div>

      {/* Right Form */}
      <div className={styles.formSection}>
        <div className={styles.card}>
          <h1>Welcome Back</h1>

          <form onSubmit={handleSubmit(onSubmit)}>
            {/* Email */}
            <input
              placeholder="Enter registered email"
              {...register("email")}
            />
            {errors.email && (
              <span className={styles.error}>{errors.email.message}</span>
            )}

            {/* Password */}
            <div className={styles.passwordField}>
              <input
                type={showPassword ? "text" : "password"}
                placeholder="Enter your password"
                {...register("password")}
              />
              <span onClick={() => setShowPassword(!showPassword)}>
                {showPassword ? "🙈" : "👁"}
              </span>
            </div>
            {errors.password && (
              <span className={styles.error}>{errors.password.message}</span>
            )}

            {/* Submit */}
            <button type="submit" disabled={loading}>
              {loading ? <div className={styles.loader}></div> : "Login"}
            </button>

            {/* Links */}
            <Link to="/auth/update-password" className={styles.link}>
              Update Password?
            </Link>

            <button
              type="button"
              onClick={handleOnClickReset}
              className={styles.secondaryBtn}
            >
              Forget Password
            </button>

            <button
              type="button"
              onClick={handleToRegister}
              className={styles.secondaryBtn}
            >
              Register
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}


// import { yupResolver } from '@hookform/resolvers/yup'
// import * as yup from "yup";
// import React from 'react'
// import { useForm } from 'react-hook-form'
// import AxiosInstance from '../../../../api/axios/axios';
// import {endPoints} from '../../../../api/endPoint/endPoint'
// import { Link, useNavigate } from 'react-router-dom';
// import "../login/login.css"


// const schema = yup.object().shape({
//     email:yup.string().email("Invalid email").required("Email is required"),
//     password:yup.string()
//     .min(6, "password must be at least 6 characters")
//     .max(20, "password cannot exceed 20 characters")
//     .required("password is required"),
   
// })

// export default function Login() {
//     const {
//         register,
//         handleSubmit,
//         formState: { errors },
//     } = useForm({
//         resolver:yupResolver(schema),
//     })
//     const navigate =  useNavigate()

//     const onSubmit = async (data) => {
  
//       const loginData ={
//         email : data.email,
//         password : data.password

//       }
//       try {
//         const response = await AxiosInstance.post(
//           endPoints.auth.signIn, 
//           loginData) 
//         console.log(response);
        
//         if (response.data.status === true) {
//           alert(response.data.message)
//           navigate('/product/create')
//           sessionStorage.setItem("token", response.data.token);
//         } else {
//           alert(response.data.message)
  
//         }
  
//       } catch {
//         console.log("error");
//       }
//     }

//     const handleOnClickReset=()=>{
//       navigate('/auth/reset-password')
//     }
//     const handleToRegister=()=>{
//       navigate('/auth/register')
//     }

//     return (
//         <>
//         <h1 className='header'>LogIn</h1>
//             <form onSubmit={handleSubmit(onSubmit)}
//             style={{display:"flex",
//               justifyContent:"center",
//               alignItems:"center",
//               flexDirection:"column",
//               gap:"10px"
//             }}
//             >
//       <label style={{color : "#FFFF"}}>email</label>
//       <input placeholder='enter registered email'  {...register("email")} />
//       {errors.email && <span style={{color:"red"}}>{errors.email.message}</span>}

//       <label style={{color : '#FFFF'}}>password</label>
//       <input placeholder = 'enter your password' {...register("password", { required: true })} />
//       {errors.password && <span style ={{color:"red"}}>{errors.password.message}</span>}

//       <input type="submit" />
//       <Link to="/auth/update-password" className='navigate-text-link'>Update Password?</Link>

//       <button onClick={handleOnClickReset} >Foget Password</button>
//       <button onClick={handleToRegister}>register</button>

//     </form>


//         </>
//     )
// }
