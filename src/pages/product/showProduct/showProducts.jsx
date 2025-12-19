// import React, { useState, useEffect } from "react";
// import { useForm } from "react-hook-form"; // <-- 1. Import useForm
// import AxiosInstance from "../../../../api/axios/axios";
// import { endPoints } from "../../../../api/endPoint/endPoint";
// import { Link, useNavigate } from "react-router-dom";

// export default function ShowProduts() {
//   const [products, setProducts] = useState([]); // This will hold all products from the API
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const navigate = useNavigate();

//   // 2. Setup react-hook-form to watch for changes
//   const { register, watch } = useForm();
//   const searchTerm = watch("search") || ""; // Get the value from the "search" input

//   // Fetch all products once on load
//   useEffect(() => {
//     const fetchProducts = async () => {
//       try {
//         const response = await AxiosInstance.get(endPoints.product.list);
//         if (response.data.status === true) {
//           setProducts(response.data.data);
//         } else {
//           setError(response.data.message || "Failed to fetch products.");
//         }
//       } catch (err) {
//         console.error("Error fetching products:", err);
//         setError("An error occurred while fetching data.");
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchProducts();
//   }, []);

//   // 3. Filter the products based on the searchTerm
//   // This filter runs every time the component re-renders
//   const filteredProducts = products.filter(
//     (product) =>
//       product.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
//       product.subtitle.toLowerCase().includes(searchTerm.toLowerCase())
//   );

//   // --- Render logic ---

//   if (loading) {
//     return <p>Loading products...</p>;
//   }

//   if (error) {
//     return <p style={{ color: "red" }}>Error: {error}</p>;
//   }

//   const handleUpdateProduct = () => {
//     navigate("/api/post/update/:id");
//   };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1 style={{ color: "#FFFFFF" }}>Product List</h1>
//       <Link to="/product/create">Add New Product</Link>

//       {/* 4. Add the search form */}
//       <form style={{ margin: "20px 0", color: "#FFFFFF" }}>
//         <label htmlFor="search">Search Products: </label>
//         <input
//           id="search"
//           type="text"
//           placeholder="Search by title or subtitle"
//           {...register("search")}
//           style={{ width: "300px" }}
//         />
//       </form>
//       {/* End of search form */}

//       {/* <hr style={{ margin: "20px 0"}} /> */}

//       <table
//         style={{
//           border: "1px solid ",
//           color: "#FFFF",
//           borderCollapse: "collapse",
//           width: "90%",
//         }}
//       >
//         <thead>
//           <tr>
//             <th
//               style={{ border: "1px solid ", padding: "8px", color: "#FFFFFF" }}
//             >
//               Title
//             </th>
//             <th
//               style={{ border: "1px solid ", padding: "8px", color: "#FFFFFF" }}
//             >
//               Subtitle
//             </th>
//             <th
//               style={{ border: "1px solid ", padding: "8px", color: "#FFFFFF" }}
//             >
//               Content
//             </th>
//           </tr>
//         </thead>
//         <tbody>
//           {/* 5. Map over filteredProducts instead of products */}
//           {filteredProducts.length > 0 ? (
//             filteredProducts.map((product) => (
//               <tr key={product.id || product.title}>
//                 <td
//                   style={{
//                     border: "1px solid ",
//                     padding: "8px",
//                     color: "#FFFFFF",
//                   }}
//                 >
//                   {product.title}
//                 </td>
//                 <td
//                   style={{
//                     border: "1px solid ",
//                     padding: "8px",
//                     color: "#FFFFFF",
//                   }}
//                 >
//                   {product.subtitle}
//                 </td>
//                 <td
//                   style={{
//                     border: "1px solid ",
//                     padding: "8px",
//                     color: "#FFFFFF",
//                   }}
//                 >
//                   {product.content}
//                 </td>
//               </tr>
//             ))
//           ) : (
//             <tr>
//               <td colSpan="3" style={{ textAlign: "center", padding: "10px" }}>
//                 {/* Show a different message if products exist but don't match search */}
//                 {products.length > 0
//                   ? "No products match your search."
//                   : "No products found."}
//               </td>
//             </tr>
//           )}
//         </tbody>
//       </table>
//       <button type="button" onClick={handleUpdateProduct}>
//         Update product
//       </button>
//     </div>
//   );
// }



import { React, useState, useEffect, use } from "react";
import AxiosInstance from "../../../../api/axios/axios";
// import { endPoints } from "../../../../api/endPoints/endPoints";
import { endPoints } from "../../../../api/endPoint/endPoint";
import { Link } from "react-router-dom";
import HandleDelete from "../../../../component/sweetAlert/sweetAlert";

export default function ShowProduts() {
  const [products, setProducts] = useState([]);
  const [deleteId, setDeletedId] = useState(null);
  const [toggle, setToggle] = useState(false);
  console.log("deleteId", deleteId);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const response = await AxiosInstance.get(endPoints.product.list);
        console.log("FULL API RESPONSE:", response.data.data);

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
      const response = await AxiosInstance.delete(
        `${endPoints.product.delete}/${deleteId}`
      );
      const dataList = await AxiosInstance.get(
        endPoints.product.list
      )
      setToggle(false)
      console.log("deleted", response);
      console.log("Delete response", response);
    } catch (error) {}
  };

  return (
    <div style={{ padding: "20px" }}>
      <>
        <div>
          <h1>Product List</h1>

          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              marginTop: "20px",
              border: "2px solid #444",
            }}
          >
            <thead>
              <tr style={{ background: "#4A90E2", color: "white" }}>
                <th style={thStyle}>Title</th>
                <th style={thStyle}>Subtitle</th>
                <th style={thStyle}>Content</th>
              </tr>
            </thead>

            <tbody>
              {products.map((item, index) => (
                <>
                  <tr
                    key={index}
                    style={{
                      background: index % 2 === 0 ? "#E3F2FD" : "#FFF9C4", // alternating colors
                      borderBottom: "1px solid #999",
                    }}
                  >
                    <td style={tdStyle}>{item.title}</td>
                    <td style={tdStyle}>{item.subtitle}</td>
                    <td style={tdStyle}>{item.content}</td>
                  </tr>
                  <Link to={`/api/post/updateData/${item._id}`}>Update</Link>
                  <button
                    onClick={() => {
                      setDeletedId(item._id), setToggle(true);
                    }}
                  >
                    Delete
                  </button>
                </>
              ))}
            </tbody>
          </table>
        </div>
      </>
      {toggle && <HandleDelete handleDelete={handleDelete} />}
    </div>
  );
}
const thStyle = {
  padding: "12px",
  textAlign: "left",
  borderRight: "1px solid #ddd",
  borderBottom: "2px solid #ccc",
  fontWeight: "700",
  fontSize: "16px",
};

const tdStyle = {
  padding: "12px",
  color: "#222",
  fontSize: "15px",
  fontWeight: "500",
};
