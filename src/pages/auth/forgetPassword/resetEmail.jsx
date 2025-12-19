
import { yupResolver } from '@hookform/resolvers/yup'
import * as yup from "yup";
import React from 'react'
import { useForm } from 'react-hook-form'
import AxiosInstance from '../../../../api/axios/axios';
import {endPoints} from '../../../../api/endPoint/endPoint'
import { Link, useNavigate, useParams } from 'react-router-dom';



const schema = yup.object().shape({
    email:yup.string().email("Invalid email").required("Email is required"),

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

   const { userId, token } = useParams();

    const onSubmit = async (data) => {
  
      const resetData ={
        email : data.email

      }
      try {
        const response = await AxiosInstance.post(
          endPoints.auth.resetEmail, 
          resetData,
          `${endPoints.auth.resetLink}/${userId}/${token}`) 
        console.log(response);
        
        if (response.data.status === true) {
         
          alert(response.data.message)
         navigate('/')
         //  sessionStorage.setItem("token", response.data.token);
        } else {
          alert(response.data.message)
  
        }
  
      } catch {
        console.log("error");
      }
    }

    return (
        <>
        <h1 className='header'>reset Email</h1>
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


      <input type="submit" />
      

     

    </form>


        </>
    )
}
