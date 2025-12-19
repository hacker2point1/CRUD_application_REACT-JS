// import React, { useState, useEffect } from "react";
// // import AxiosInstance from "../../../../api/axios/axios";
// import { endPoints } from "../../../../api/endPoint/endPoint";
// import AxiosInstance from "../../../../api/axios/axios";

// const ProfileDetails = () => {
//   const [userData, setUserData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState("");

//   useEffect(() => {
//     const fetchUserProfile = async () => {
//       setLoading(true);
//       setError("");

//       try {
//         const userId = localStorage.getItem("userId");
//         const token = localStorage.getItem("token");

//         if (!userId) {
//           setError("User ID not found. Please log in.");
//           setLoading(false);
//           return;
//         }

//         // --- logging to inspect endPoints value and localStorage
//         console.log("Calling profile endpoint:", endPoints.auth.profileDetails);
//         console.log("userId:", userId, "token present:", !!token);

//         // Option A (path param) — adjust to what your backend expects
//         // const url = `${endPoints.auth.profileDetails}/${userId}`;

//         // Option B (query param)
//         // const url = `${endPoints.auth.profileDetails}?userId=${encodeURIComponent(userId)}`;

//         // Option C (no id, server uses token to find user)
//         const url = `${endPoints.auth.profileDetails}/${userId}`; // try this first; change if backend expects query or no id

        

//         const response = await AxiosInstance.get(url);
//         console.log("Profile API response:", response);

//         // Safely extract payload
//         const respData = response?.data;
//         // Example server shapes: { status: true, user: {...} }, { status: true, data: {...} }, etc.
//         if (respData?.status === true) {
//           const userObj = respData.user || respData.data || respData.userData || respData;
//           setUserData(userObj);
//         } else {
//           // Use respData.message if available
//           setError(respData?.message || "Failed to fetch profile data");
//         }
//       } catch (err) {
//         console.error("Profile fetch error (full):", err);
//         console.error("Profile fetch error response:", err?.response);
//         setError(
//           err?.response?.data?.message ||
//             err?.message ||
//             "Failed to load profile. Please try again."
//         );
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchUserProfile();
//   }, []);

//   const handleImageError = (e) => {
//     e.target.src =
//       "https://via.placeholder.com/150?text=No+Image"; // use a proper image fallback
//   };

//   if (loading) return <div style={{ padding: 20 }}>Loading profile...</div>;
//   if (error)
//     return (
//       <div style={{ padding: 20, color: "red" }}>
//         <p>{error}</p>
//         <button onClick={() => window.location.reload()}>Try Again</button>
//       </div>
//     );
//   if (!userData) return <div style={{ padding: 20 }}>No profile data found</div>;

//   // Safe destructuring
//   const { name, email, address, imagePath, profileImage } = userData;
//   // pick a sensible image source
//   const displayImage =
//     (imagePath && (imagePath.startsWith("http") ? imagePath : `${imagePath}`)) ||
//     profileImage ||
//     "https://via.placeholder.com/150?text=Profile";

//   const profileFields = [
//     { label: "Name", value: name || "N/A", key: "name" },
//     { label: "Email", value: email || "N/A", key: "email" },
//     { label: "Address", value: address || "N/A", key: "address" },
//   ];

//   return (
//     <div style={{ maxWidth: 500, margin: "20px auto", padding: 20, border: "1px solid #ddd" }}>
//       <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
//         <h2>Profile Details</h2>
//         <button onClick={() => window.location.reload()}>Refresh</button>
//       </div>

//       <div style={{ display: "flex", gap: 20, marginTop: 16 }}>
//         <div style={{ flex: "0 0 120px", textAlign: "center" }}>
//           <img
//             src={displayImage}
//             alt="Profile"
//             onError={handleImageError}
//             style={{ width: 120, height: 120, borderRadius: "50%", objectFit: "cover" }}
//           />
//         </div>

//         <div style={{ flex: 1 }}>
//           {profileFields.map(({ label, value, key }) => (
//             <div key={key} style={{ marginBottom: 10 }}>
//               <strong>{label}:</strong> <span>{value}</span>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ProfileDetails;


import React, { useEffect, useState } from "react";
// import AxiosInstance from "../../../../api/axios/axios";
import { endPoints } from "../../../../api/endPoint/endPoint";
import AxiosInstance from "../../../../api/axios/axios";
// import { endPoints } from "../../../../api/endPoints/endPoints";
export default function ProfileDetails() {
  const [profile, setProfile] = useState(null);
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await AxiosInstance.get(endPoints.auth.profileDetails);
        console.log("Profile response:", response.data);
        // const data=(response.data.data||response.data);
        if (response.data.status === true) {
          setProfile(response.data.data);
        }
      } catch (error) {
        console.log("profile fetch error:", error.response);
      }
    };
    fetchProfile();
  }, []);

  if (!profile) return <h3>Loading Profile...</h3>;
  const { name, email, address, imagePath } = profile;

  return (
    <div style={{ padding: "20px" }}>
      <h1>Profile Details</h1>

      {imagePath && (
          <img
            src={`http://localhost:4000/${imagePath}`}
            alt="Profile"
            style={{
              width: "150px",
              height: "150px",
              borderRadius: "50%",
              marginBottom: "20px",
              objectFit: "cover",
            }}
          />
        )}

<div className="all-details"
style={{color:"#FFFF"}}>
 <p>
        <strong>Name:</strong> {name}
      </p>
      <p>
        <strong>Email:</strong> {email}
      </p>
      <p>
        <strong>Address:</strong> {address}
      </p>
</div>
     
    </div>
  );
}
