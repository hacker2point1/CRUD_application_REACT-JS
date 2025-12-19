import { yupResolver } from '@hookform/resolvers/yup'
import React from 'react'
import { useForm } from 'react-hook-form'
import * as yup from 'yup'
import AxiosInstance from '../../../../api/axios/axios'
import { endPoints } from '../../../../api/endPoint/endPoint'
import { useNavigate } from 'react-router-dom'

const  schema = yup.object().shape({
    oldPassword : yup.string().required("current password is required"),
    newPassword :  yup.string().required("enter  your new password")
    .min(6, "Password must be at least 6 charecters")
})

export default function ResetPassword() {

    const navigate = useNavigate()
const{
    register,
    handleSubmit,
    reset,
    formState:{errors},

}= useForm({
    resolver:yupResolver(schema)
})

const onSubmit =async(data)=>{
const passwordData =  {
    oldPassword : data.oldPassword,
    newPassword : data.newPassword
}
try{
    const response = await AxiosInstance.put(
        endPoints.auth.updatePassword,
        passwordData
    )

    if(response.data.status === true){
        alert(response.data.message)
        navigate('/')

    }
    else{
        alert(response.data.message)
    }

}
catch(err){
    console.log("error-update-password",err)
}
}


  return (
    <>
      <h1>Update  Password</h1>
      <form onSubmit={handleSubmit(onSubmit)}
      style={{
          display:"flex" ,
          justifyContent : "center",
          alignItems : "center",
          flexDirection : "column",
          gap : "10px"
         
        }}
      >
    <label style={{color:'#FFFF'}} >Old Password</label>
    <input placeholder='enter your old password'{...register("oldPassword")} />
    {
        errors.oldPassword &&  <span style={{color:"red"}}>{errors.oldPassword.message}</span>
    }
    <label style={{color:'#FFFF'}}>New Password</label>
    <input placeholder='enter your new password'{...register("newPassword")} />
    {
        errors.newPassword && <span style={{color:"red"}}>{errors.newPassword.message}</span>
    }

<input type="submit" value={"Update  Password"}/>
      </form>
    </>
  )
}
