export const endPoints = 
   { 
    auth : {
            signIn : `/auth/login`,
            signUp : `/auth/register`,
            profileDetails : `/auth/profile`,
            otp : `auth/verify-otp`, 
            // resendOtp : `auth/resend-otp`,
            updatePassword : `/auth/update-password`,
            resetEmail : `/auth/reset-password-link`,
            resetLink : `/auth/reset-password`,
            
           
            
    },
    product :{
        create: '/api/post/create',
        list : `/api/post/list`,
        update :`/api/post/update`,
        delete : `/api/delete`,
        details : `/api/post`
    }
}

// destructuring
export const endPoint = [
    endPoints.auth.signIn ,
    endPoints.auth.signUp , 
    endPoints.auth.profileDetails,
    endPoints.auth.otp,
    // endPoints.auth.resendOtp,
    endPoints.auth.resetEmail,
    endPoints.auth.resetLink,
   
    endPoints.auth.updatePassword,
    endPoints.product.create,
    endPoints.product.list,
    endPoints.product.update,
    endPoints.product.delete,
    endPoints.product.details
]