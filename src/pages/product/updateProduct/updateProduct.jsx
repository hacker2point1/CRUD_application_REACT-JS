import React, { useEffect, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";
// import { endPoints } from '../../../../api/endPoints/endPoints'
import { endPoints } from "../../../../api/endPoint/endPoint";
import axios from "axios";
import AxiosInstance from "../../../../api/axios/axios";
import { useNavigate, useParams } from "react-router-dom";
import { Link } from "react-router-dom";
// import '../css/auth.css'

const schema = yup.object().shape({
  title: yup.string().required("title is required"),
  subtitle: yup.string().required("subtitle is required"),
  content: yup.string().required("content is required"),
});

export default function UpdateProduct() {
  const { id } = useParams();
  const [productValue, setProductsValue] = useState({});
  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  console.log("kkkkk", id);
  const navigate = useNavigate();

  // const onSubmit = async (data) => {

  //     const updateProducts = {
  //         title: data.title,
  //         subtitle: data.subtitle,
  //         content: data.content
  //     }
  //     try {
  //         const response = await AxiosInstance.put(`${endPoints.product.update}/${id}`, updateProducts)
  //         console.log(response);

  //         if (response.data.status === true) {
  //             alert(response.data.message)
  //             //   sessionStorage.setItem("token" , response.data.token)
  //         } else {
  //             alert(response.data.message)

  //         }

  //     } catch {
  //         console.log("error");
  //     }
  // }

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        const response = await AxiosInstance.get(
          `${endPoints.product.details}/${id}`
        );
        setProductsValue(response.data.data);
        setValue("title", response.data.data.title);
        setValue("subtitle", response.data.data.subtitle);
        setValue("content", response.data.data.content);
      } catch (error) {}
    };

    fetchProductDetails();
    return () => {
      clearInterval(id); //unmounting
    };
  }, []);
  console.log("productValue", productValue);

  const handleClick = async (data) => {
    let updateData = {
      title: data.title,
      subtitle: data.subtitle,
      content: data.content,
    };

    try {
      const response = await AxiosInstance.put(
        `${endPoints.product.update}/${id}`,
        updateData
      );
      if (response.data.status === true) {
        alert(response.data.message);
        navigate("/api/post/list");
        // if (finish) {
        //   navigate("/api/post/list");
        // }
        // else {
        setValue("title", "");
        setValue("subtitle", "");
        setValue("content", "");
      }
      // }
      else {
        alert(response.data.message);
      }
    } catch (error) {
      console.log("error");
    }
  };

  return (
    <div id="login-page" className="auth-container">
      <h3>Update Product</h3>
      <form
        onSubmit={handleSubmit(handleClick)}
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          gap: "15px",
        }}
      >
        <input
          type="text"
          placeholder="enter your title"
          {...register("title")}
        />
        {errors.title && (
          <span style={{ color: "red" }}>{errors.title.message}</span>
        )}

        <input
          type="text"
          placeholder="enter your subtitle"
          {...register("subtitle", { required: true })}
        />
        {errors.subtitle && (
          <span style={{ color: "red" }}>{errors.subtitle.message}</span>
        )}

        <input
          type="text"
          placeholder="enter your content"
          {...register("content", { required: true })}
        />
        {errors.content && (
          <span style={{ color: "red" }}>{errors.content.message}</span>
        )}

        <button type="submit">submit</button>
      </form>

      {/* <Link to="/product/productList">
                <button>click to show product details</button>
            </Link> */}
    </div>
  );
}

// import { React, useState, useEffect } from "react";
// import { set, useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import { Link, useNavigate } from "react-router-dom";
// import { endPoints } from "../../../../api/endPoints/endPoints";
// import AxiosInstance from "../../../../api/axios/axios";
// import { useParams } from "react-router-dom";

// const schema = yup.object().shape({
//   title: yup.string().required("Title is required"),
//   subtitle: yup.string().required("subtitle is required"),

//   content: yup.string().required("content is required"),
// });
// export default function UpdateProduct() {
//   const navigate = useNavigate();
//   const { id } = useParams();
//   const [productValue, setProductsValue] = useState({});

//   const [finish, setFinish] = useState(false);
//   const {
//     register,
//     handleSubmit,
//     setValue,
//     clearErrors,
//     watch,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(schema),
//   });
//   useEffect(() => {
//     const fetchProductDetails = async () => {
//       try {
//         const response = await AxiosInstance.get(
//           `${endPoints.product.details}/${id}`
//         );
//         setProductsValue(response.data.data);
//         setValue("title", response.data.data.title);
//         setValue("subtitle", response.data.data.subtitle);
//         setValue("content", response.data.data.content);
//       } catch (error) {}
//     };

//     fetchProductDetails();
//     return()=>{
//       clearInterval(id) //unmounting
//     }
//   }, []);
//   console.log("productValue", productValue);

//   const handleClick = async (data) => {
//     let updateData = {
//       title: data.title,
//       subtitle: data.subtitle,
//       content: data.content,
//     };

//     try {
//       const response = await AxiosInstance.put(
//         `${endPoints.product.update}/${id}`,
//         updateData
//       );
//       if (response.data.status === true) {
//         alert(response.data.message);
//         if (finish) {
//           navigate("/product/list");
//         } else {
//           setValue("title", "");
//           setValue("subtitle", "");
//           setValue("content", "");
//         }
//       } else {
//         alert(response.data.message);
//       }
//     } catch (error) {
//       console.log("error");
//     }
//   };

//   return (
//     <>
//       <h1>Update Product</h1>
//       <form onSubmit={handleSubmit(handleClick)}>
//         <label htmlFor="title">Title</label>
//         <input
//           id="title"
//           type="text"
//           placeholder="Enter your title"
//           {...register("title")}
//           style={{ marginBottom: "10px", marginLeft: "10px" }}
//         />
//         {errors.title && (
//           <span
//             style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
//           >
//             {errors.title.message}
//           </span>
//         )}{" "}
//         <br />
//         <label htmlFor="subtitle">Subtitle</label>
//         <input
//           id="subtitle"
//           type="text"
//           placeholder="Enter your content"
//           {...register("subtitle")}
//           style={{ marginBottom: "10px", marginLeft: "10px" }}
//         />
//         {errors.subtitle && (
//           <span
//             style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
//           >
//             {errors.subtitle.message}
//           </span>
//         )}
//         <br />
//         <label htmlFor="content">content</label>
//         <input
//           id="content"
//           type="text"
//           placeholder="Enter your content"
//           {...register("content")}
//           style={{ marginBottom: "10px", marginLeft: "10px" }}
//         />
//         {errors.content && (
//           <span
//             style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
//           >
//             {errors.content.message}
//           </span>
//         )}
//         <br />
//         <button
//           type="submit"
//           onClick={() => setFinish(false)}
//           style={{
//             marginRight: "10px",
//             marginTop: "30px",
//             padding: "8px 18px",
//           }}
//         >
//           Save & Add Another
//         </button>
//         <button
//           type="submit"
//           onClick={() => setFinish(true)}
//           style={{ padding: "8px 18px" }}
//         >
//           Finish
//         </button>
//         {/* <input type="submit" value={"Create Product"} /> */}
//       </form>
//     </>
//   );
// }
