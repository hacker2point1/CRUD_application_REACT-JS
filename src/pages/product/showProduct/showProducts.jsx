import React, { useState, useEffect } from "react";
import AxiosInstance from "../../../../api/axios/axios";
import { endPoints } from "../../../../api/endPoint/endPoint";
import { Link } from "react-router-dom";
import HandleDelete from "../../../../component/sweetAlert/sweetAlert";
import { FaEdit, FaTrash, FaPlus } from "react-icons/fa";
import styles from "./ShowProduct.module.css";

export default function ShowProducts() {
  const [products, setProducts] = useState([]);
  const [deleteId, setDeletedId] = useState(null);
  const [toggle, setToggle] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await AxiosInstance.get(endPoints.product.list);
        if (response.data.status === true) {
          setProducts(response.data.data);
        }
      } catch (error) {
        console.log("Error fetching products", error);
      }
    };
    fetchProduct();
  }, []);

  const handleDelete = async () => {
    try {
      await AxiosInstance.delete(
        `${endPoints.product.delete}/${deleteId}`
      );

      const dataList = await AxiosInstance.get(endPoints.product.list);
      setProducts(dataList.data.data);
      setToggle(false);
    } catch (error) {
      console.log("Delete error", error);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>

        {/* Header */}
        <div className={styles.header}>
          <h1 className={styles.title}>Product List</h1>

          {/* Add More Link */}
          <Link to="/product/create" className={styles.addLink}>
            <FaPlus /> Add More
          </Link>
        </div>

        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Subtitle</th>
              <th>Content</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {products.map((item, index) => (
              <tr key={index} className={styles.row}>
                <td>{item.title}</td>
                <td>{item.subtitle}</td>
                <td>{item.content}</td>

                <td className={styles.actions}>
                  <Link
                    to={`/api/post/updateData/${item._id}`}
                    className={`${styles.iconBtn} ${styles.edit}`}
                  >
                    <FaEdit />
                  </Link>

                  <button
                    className={`${styles.iconBtn} ${styles.delete}`}
                    onClick={() => {
                      setDeletedId(item._id);
                      setToggle(true);
                    }}
                  >
                    <FaTrash />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {toggle && (
        <HandleDelete
          handleDelete={handleDelete}
          onCancel={() => {
            setToggle(false);
            setDeletedId(null);
          }}
        />
      )}
    </div>
  );
}
// import { React, useState, useEffect, use } from "react";
// import AxiosInstance from "../../../../api/axios/axios";
// // import { endPoints } from "../../../../api/endPoints/endPoints";
// import { endPoints } from "../../../../api/endPoint/endPoint";
// import { Link } from "react-router-dom";
// import HandleDelete from "../../../../component/sweetAlert/sweetAlert";

// export default function ShowProduts() {
//   const [products, setProducts] = useState([]);
//   const [deleteId, setDeletedId] = useState(null);
//   const [toggle, setToggle] = useState(false);
//   console.log("deleteId", deleteId);

//   useEffect(() => {
//     const fetchProduct = async () => {
//       try {
//         const response = await AxiosInstance.get(endPoints.product.list);
//         console.log("FULL API RESPONSE:", response.data.data);

//         if (response.data.status === true) {
//           setProducts(response.data.data);
//         }
//       } catch (error) {
//         console.log("Error fetching products", error);
//       }
//     };
//     fetchProduct();
//   }, []);

//   const handleDelete = async () => {
//     try {
//       const response = await AxiosInstance.delete(
//         `${endPoints.product.delete}/${deleteId}`
//       );
//       const dataList = await AxiosInstance.get(
//         endPoints.product.list
//       )
//       setToggle(false)
//       console.log("deleted", response);
//       console.log("Delete response", response);
//     } catch (error) {}
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <>
//         <div>
//           <h1>Product List</h1>

//           <table
//             style={{
//               width: "100%",
//               borderCollapse: "collapse",
//               marginTop: "20px",
//               border: "2px solid #444",
//             }}
//           >
//             <thead>
//               <tr style={{ background: "#4A90E2", color: "white" }}>
//                 <th style={thStyle}>Title</th>
//                 <th style={thStyle}>Subtitle</th>
//                 <th style={thStyle}>Content</th>
//               </tr>
//             </thead>

//             <tbody>
//               {products.map((item, index) => (
//                 <>
//                   <tr
//                     key={index}
//                     style={{
//                       background: index % 2 === 0 ? "#E3F2FD" : "#FFF9C4", // alternating colors
//                       borderBottom: "1px solid #999",
//                     }}
//                   >
//                     <td style={tdStyle}>{item.title}</td>
//                     <td style={tdStyle}>{item.subtitle}</td>
//                     <td style={tdStyle}>{item.content}</td>
//                   </tr>
//                   <Link to={`/api/post/updateData/${item._id}`}>Update</Link>
//                   <button
//                     onClick={() => {
//                       setDeletedId(item._id), setToggle(true);
//                     }}
//                   >
//                     Delete
//                   </button>
//                 </>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </>
//       {toggle && <HandleDelete handleDelete={handleDelete} />}
//     </div>
//   );
// }
// const thStyle = {
//   padding: "12px",
//   textAlign: "left",
//   borderRight: "1px solid #ddd",
//   borderBottom: "2px solid #ccc",
//   fontWeight: "700",
//   fontSize: "16px",
// };

// const tdStyle = {
//   padding: "12px",
//   color: "#222",
//   fontSize: "15px",
//   fontWeight: "500",
// };
