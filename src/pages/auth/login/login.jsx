// import { yupResolver } from '@hookform/resolvers/yup'
// import React from 'react'
// import { useForm } from 'react-hook-form'
// import * as yup from 'yup'

// const schema = yup.object().shape({
//   email : yup.string().email('Invalid Email').required('Email is required'),
//   password: yup
//     .string()
//     .min(6, "password must be at least 6 characters")
//     .max(20, "password cannot exceed 20 characters")
//     // .matches(/[A-Z]/, 'Password must contain at least one uppercase letter') //extra
//     // .matches(/[0-9]/, 'Password must contain at least one number') //extra
//     .required("password is required"),
// })
// export default function Login() {
//   const {
//     register,  //onChange
//     handleSubmit,  //onClick
   
//     formState: { errors },  //handleError
//   } = useForm({
//     resolver : yupResolver(schema)
//   })

//   const handleClick = (()=>{
//     console.log("Clicked")
//   })

//   return (
//     <>
//       <form onSubmit={handleSubmit(handleClick)}
//       style={{
//         display : "flex",
//         justifyContent : "center",
//         alignItems : "center",
//         flexDirection : "column"
//       }}>
      
//       <input {...register("email")} 
//       placeholder='email'/>
//       {errors.email && <span style={{color : "red"}}>{errors.email.message}</span>}
      
//       <input {...register("password", { required: true })}
//       placeholder='password' />
//       {errors.password && <span style={{color : "red"}}>{errors.password.message}</span>}

//       <input type="submit" />
//     </form>
//     </>
//   )
// }




import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from "yup";
import React from 'react'
import { useForm } from 'react-hook-form'
import AxiosInstance from '../../../../api/axios/axios';
import {endPoints} from '../../../../api/endPoint/endPoint'
import { Link, useNavigate } from 'react-router-dom';
import "../login/login.css"


const schema = yup.object().shape({
    email:yup.string().email("Invalid email").required("Email is required"),
    password:yup.string()
    .min(6, "password must be at least 6 characters")
    .max(20, "password cannot exceed 20 characters")
    .required("password is required"),
   
})

export default function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm({
        resolver:yupResolver(schema),
    })
    const navigate =  useNavigate()

    const onSubmit = async (data) => {
  
      const loginData ={
        email : data.email,
        password : data.password

      }
      try {
        const response = await AxiosInstance.post(
          endPoints.auth.signIn, 
          loginData) 
        console.log(response);
        
        if (response.data.status === true) {
          alert(response.data.message)
          navigate('/product/create')
          sessionStorage.setItem("token", response.data.token);
        } else {
          alert(response.data.message)
  
        }
  
      } catch {
        console.log("error");
      }
    }

    const handleOnClickReset=()=>{
      navigate('/auth/reset-password')
    }
    const handleToRegister=()=>{
      navigate('/auth/register')
    }

    return (
        <>
        <h1 className='header'>LogIn</h1>
            <form onSubmit={handleSubmit(onSubmit)}
            style={{display:"flex",
              justifyContent:"center",
              alignItems:"center",
              flexDirection:"column",
              gap:"10px"
            }}
            >
      <label style={{color : "#FFFF"}}>email</label>
      <input placeholder='enter registered email'  {...register("email")} />
      {errors.email && <span style={{color:"red"}}>{errors.email.message}</span>}

      <label style={{color : '#FFFF'}}>password</label>
      <input placeholder = 'enter your password' {...register("password", { required: true })} />
      {errors.password && <span style ={{color:"red"}}>{errors.password.message}</span>}

      <input type="submit" />
      <Link to="/auth/update-password" className='navigate-text-link'>Update Password?</Link>

      <button onClick={handleOnClickReset} >Foget Password</button>
      <button onClick={handleToRegister}>register</button>

    </form>


        </>
    )
}
