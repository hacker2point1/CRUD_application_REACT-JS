
import React, { useEffect, useState } from "react";
import { endPoints } from "../../../../api/endPoint/endPoint";
import AxiosInstance from "../../../../api/axios/axios";
import styles from "./ProfileDetails.module.css";

export default function ProfileDetails() {
  const [profile, setProfile] = useState(null);

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await AxiosInstance.get(endPoints.auth.profileDetails);

        if (response.data.status === true) {
          setProfile(response.data.data);
        }
      } catch (error) {
        console.log("profile fetch error:", error.response);
      }
    };

    fetchProfile();
  }, []);

  if (!profile) {
    return <h3 className={styles.loading}>Loading Profile...</h3>;
  }

  const { name, email, address, imagePath } = profile;

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>Profile Details</h1>

        <div className={styles.imageWrapper}>
          {imagePath ? (
            <img
              src={`http://localhost:4000/${imagePath}`}
              alt="Profile"
              className={styles.profileImage}
            />
          ) : (
            <div className={styles.placeholderImage}>📷</div>
          )}
        </div>

        <div className={styles.details}>
          <p>
            <span>Name:</span> {name}
          </p>
          <p>
            <span>Email:</span> {email}
          </p>
          <p>
            <span>Address:</span> {address}
          </p>
        </div>
      </div>
    </div>
  );
}

// import React, { useEffect, useState } from "react";

// import { endPoints } from "../../../../api/endPoint/endPoint";
// import AxiosInstance from "../../../../api/axios/axios";

// export default function ProfileDetails() {
//   const [profile, setProfile] = useState(null);
//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         const response = await AxiosInstance.get(endPoints.auth.profileDetails);
//         console.log("Profile response:", response.data);
//         // const data=(response.data.data||response.data);
//         if (response.data.status === true) {
//           setProfile(response.data.data);
//         }
//       } catch (error) {
//         console.log("profile fetch error:", error.response);
//       }
//     };
//     fetchProfile();
//   }, []);

//   if (!profile) return <h3>Loading Profile...</h3>;
//   const { name, email, address, imagePath } = profile;

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Profile Details</h1>

//       {imagePath && (
//           <img
//             src={`http://localhost:4000/${imagePath}`}
//             alt="Profile"
//             style={{
//               width: "150px",
//               height: "150px",
//               borderRadius: "50%",
//               marginBottom: "20px",
//               objectFit: "cover",
//             }}
//           />
//         )}

// <div className="all-details"
// style={{color:"#FFFF"}}>
//  <p>
//         <strong>Name:</strong> {name}
//       </p>
//       <p>
//         <strong>Email:</strong> {email}
//       </p>
//       <p>
//         <strong>Address:</strong> {address}
//       </p>
// </div>
     
//     </div>
//   );
// }
