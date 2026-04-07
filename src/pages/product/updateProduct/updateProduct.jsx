import React, { useEffect, useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { endPoints } from "../../../../api/endPoint/endPoint";
import AxiosInstance from "../../../../api/axios/axios";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./UpdateProduct.module.css";

const schema = yup.object().shape({
  title: yup.string().required("title is required"),
  subtitle: yup.string().required("subtitle is required"),
  content: yup.string().required("content is required"),
});

export default function UpdateProduct() {
  const { id } = useParams();
  const [productValue, setProductsValue] = useState({});
  const [loading, setLoading] = useState(false); // ✅ added

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const navigate = useNavigate();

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
      } catch (error) {
        console.log("error");
      }
    };

    fetchProductDetails();

    return () => {
      clearInterval(id);
    };
  }, []);

  const handleClick = async (data) => {
    let updateData = {
      title: data.title,
      subtitle: data.subtitle,
      content: data.content,
    };

    try {
      setLoading(true); // ✅ start loader

      const response = await AxiosInstance.put(
        `${endPoints.product.update}/${id}`,
        updateData
      );

      if (response.data.status === true) {
        alert(response.data.message);
        navigate("/api/post/list");

        setValue("title", "");
        setValue("subtitle", "");
        setValue("content", "");
      } else {
        alert(response.data.message);
      }
    } catch (error) {
      console.log("error");
    } finally {
      setLoading(false); // ✅ stop loader
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Update Product</h2>

        <form
          onSubmit={handleSubmit(handleClick)}
          className={styles.form}
        >
          <div className={styles.formGroup}>
            <input
              type="text"
              placeholder="Enter your title"
              {...register("title")}
            />
            {errors.title && (
              <span className={styles.error}>{errors.title.message}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <input
              type="text"
              placeholder="Enter your subtitle"
              {...register("subtitle")}
            />
            {errors.subtitle && (
              <span className={styles.error}>{errors.subtitle.message}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <input
              type="text"
              placeholder="Enter your content"
              {...register("content")}
            />
            {errors.content && (
              <span className={styles.error}>{errors.content.message}</span>
            )}
          </div>

          {/* Button with Loader */}
          <button
            type="submit"
            className={styles.button}
            disabled={loading}
          >
            {loading ? (
              <div className={styles.loader}></div>
            ) : (
              "Update Product"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}
// import React, { useEffect, useState } from "react";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import { useForm } from "react-hook-form";
// // import { endPoints } from '../../../../api/endPoints/endPoints'
// import { endPoints } from "../../../../api/endPoint/endPoint";
// import axios from "axios";
// import AxiosInstance from "../../../../api/axios/axios";
// import { useNavigate, useParams } from "react-router-dom";
// import { Link } from "react-router-dom";
// // import '../css/auth.css'

// const schema = yup.object().shape({
//   title: yup.string().required("title is required"),
//   subtitle: yup.string().required("subtitle is required"),
//   content: yup.string().required("content is required"),
// });

// export default function UpdateProduct() {
//   const { id } = useParams();
//   const [productValue, setProductsValue] = useState({});
//   const {
//     register,
//     handleSubmit,
//     setValue,
//     clearErrors,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(schema),
//   });
//   console.log("kkkkk", id);
//   const navigate = useNavigate();

//   // const onSubmit = async (data) => {

//   //     const updateProducts = {
//   //         title: data.title,
//   //         subtitle: data.subtitle,
//   //         content: data.content
//   //     }
//   //     try {
//   //         const response = await AxiosInstance.put(`${endPoints.product.update}/${id}`, updateProducts)
//   //         console.log(response);

//   //         if (response.data.status === true) {
//   //             alert(response.data.message)
//   //             //   sessionStorage.setItem("token" , response.data.token)
//   //         } else {
//   //             alert(response.data.message)

//   //         }

//   //     } catch {
//   //         console.log("error");
//   //     }
//   // }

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
//     return () => {
//       clearInterval(id); //unmounting
//     };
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
//         navigate("/api/post/list");
//         // if (finish) {
//         //   navigate("/api/post/list");
//         // }
//         // else {
//         setValue("title", "");
//         setValue("subtitle", "");
//         setValue("content", "");
//       }
//       // }
//       else {
//         alert(response.data.message);
//       }
//     } catch (error) {
//       console.log("error");
//     }
//   };

//   return (
//     <div id="login-page" className="auth-container">
//       <h3>Update Product</h3>
//       <form
//         onSubmit={handleSubmit(handleClick)}
//         style={{
//           display: "flex",
//           alignItems: "center",
//           justifyContent: "center",
//           flexDirection: "column",
//           gap: "15px",
//         }}
//       >
//         <input
//           type="text"
//           placeholder="enter your title"
//           {...register("title")}
//         />
//         {errors.title && (
//           <span style={{ color: "red" }}>{errors.title.message}</span>
//         )}

//         <input
//           type="text"
//           placeholder="enter your subtitle"
//           {...register("subtitle", { required: true })}
//         />
//         {errors.subtitle && (
//           <span style={{ color: "red" }}>{errors.subtitle.message}</span>
//         )}

//         <input
//           type="text"
//           placeholder="enter your content"
//           {...register("content", { required: true })}
//         />
//         {errors.content && (
//           <span style={{ color: "red" }}>{errors.content.message}</span>
//         )}

//         <button type="submit">submit</button>
//       </form>

//       {/* <Link to="/product/productList">
//                 <button>click to show product details</button>
//             </Link> */}
//     </div>
//   );
// }
