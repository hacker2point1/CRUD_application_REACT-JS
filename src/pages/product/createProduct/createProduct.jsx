import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useNavigate } from "react-router-dom";
import AxiosInstance from "../../../../api/axios/axios";
import { endPoints } from "../../../../api/endPoint/endPoint";
import styles from "./createProduct.module.css";

const schema = yup.object().shape({
  title: yup.string().required("Title is required"),
  subtitle: yup.string().required("Subtitle is required"),
  content: yup.string().required("Content is required"),
});

export default function ProductCreate() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false); // ✅ added

  const handleViewProfile = () => {
    navigate("/auth/profile");
  };

  const handleList = () => {
    navigate("/api/post/list");
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: yupResolver(schema),
  });

  const handleClick = async (data) => {
    let createData = {
      title: data.title,
      subtitle: data.subtitle,
      content: data.content,
    };

    try {
      setLoading(true); 

      const response = await AxiosInstance.post(
        endPoints.product.create,
        createData
      );

      if (response.data.status === true) {
        alert(response.data.message);
        reset();
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.log("error");
    } finally {
      setLoading(false); 
    }
  };

  return (
    <div className={styles.container}>
      <form className={styles.form} onSubmit={handleSubmit(handleClick)}>
        <h1 className={styles.title}>Create Product</h1>

        <div className={styles.formGroup}>
          <label>Title</label>
          <input type="text" placeholder="Enter your title" {...register("title")} />
          {errors.title && <span className={styles.error}>{errors.title.message}</span>}
        </div>

        <div className={styles.formGroup}>
          <label>Subtitle</label>
          <input type="text" placeholder="Enter subtitle" {...register("subtitle")} />
          {errors.subtitle && <span className={styles.error}>{errors.subtitle.message}</span>}
        </div>

        <div className={styles.formGroup}>
          <label>Content</label>
          <textarea placeholder="Enter content" {...register("content")} />
          {errors.content && <span className={styles.error}>{errors.content.message}</span>}
        </div>

        {/* Submit Button with Loader */}
        <button
          type="submit"
          className={`${styles.btn} ${styles.primary}`}
          disabled={loading}
        >
          {loading ? <div className={styles.loader}></div> : "Create Product"}
        </button>

        <button
          type="button"
          className={`${styles.btn} ${styles.secondary}`}
          onClick={handleList}
        >
          View All Products
        </button>

        <button
          type="button"
          className={`${styles.btn} ${styles.outline}`}
          onClick={handleViewProfile}
        >
          View Profile
        </button>
      </form>
    </div>
  );
}
// import React from "react";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import { Link, useNavigate } from "react-router-dom";
// // import { endPoints } from "../../../../api/endPoints/endPoints";
// import AxiosInstance from "../../../../api/axios/axios";
// import { endPoints } from "../../../../api/endPoint/endPoint";

//   const schema = yup.object().shape({
//     title: yup.string().required("Title is required"),
//     subtitle: yup.string().required("subtitle is required"),

//     content: yup.string().required("content is required"),
//   });
//   export default function ProductCreate() {
//      const navigate = useNavigate();

//      const handleViewProfile=()=>{
//       navigate('/auth/profile')
//      }
//      const handleList = ()=>{
//       navigate('/api/post/list')
//      }
//       const {
//         register,
//         handleSubmit,
//         formState: { errors },
//       } = useForm({
//         resolver: yupResolver(schema),
//       });
//       const handleClick = async(data) => {
//         let createData={
//          title:data.title,
//          subtitle:data.subtitle,
//          content:data.content
//         }

        
       
//        try {
//          const response = await AxiosInstance.post(
//            endPoints.product.create,
//            createData
//          );
//          if (response.data.status === true) {
//            alert(response.data.message);
           
        
//          } else {
//            alert(response.data.message);
//          }
//        } catch (error) {
//          console.log("error");
//        }
//      };



//   return (
//       <>
//         <h1>Create Product</h1>
//         <form onSubmit={handleSubmit(handleClick)}
//         style={{
//           display:"flex" ,
//           justifyContent : "center",
//           alignItems : "center",
//           flexDirection : "column",
//           gap : "10px"
         
//         }}
//         >
//           <label htmlFor="title">Title</label>
//           <input
//             id="title"
//             type="title"
//             placeholder="Enter your title"
//             {...register("title")}
//             style={{ marginBottom: "10px", marginLeft: "10px" }}
//           />
//           {errors.title && (
//             <span
//               style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
//             >
//               {errors.title.message}
//             </span>
//           )}{" "}
         
//           <label htmlFor="subtitle">Subtitle</label>
//           <input
//             id="subtitle"
//             type="subtitle"
//             placeholder="Enter your content"
//             {...register("subtitle")}
//             style={{ marginBottom: "10px", marginLeft: "10px" }}
//           />
//           {errors.subtitle && (
//             <span
//               style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
//             >
//               {errors.subtitle.message}
//             </span>
            
//           )}
          
//           <label htmlFor="content">content</label>
//           <input
//             id="content"
//             type="content"
//             placeholder="Enter your content"
//             {...register("content")}
//             style={{ marginBottom: "10px", marginLeft: "10px" }}
//           />
//           {errors.content && (
//             <span
//               style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
//             >
//               {errors.content.message}
//             </span>
            
//           )}
          
//           <input type="submit" value={"Create Product"} />
//           <button type="button" onClick={handleList}>View All Products</button>
//           <button  type="button" onClick={handleViewProfile}>view profile</button>
          
//         </form>
        
//       </>
//     );
// }