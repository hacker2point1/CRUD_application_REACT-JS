import { yupResolver } from "@hookform/resolvers/yup";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import AxiosInstance from "../../../../api/axios/axios";
import { endPoints } from "../../../../api/endPoint/endPoint";
import { useNavigate } from "react-router-dom";
import styles from "./ResetPassword.module.css";

const schema = yup.object().shape({
  oldPassword: yup.string().required("current password is required"),
  newPassword: yup
    .string()
    .required("enter your new password")
    .min(6, "Password must be at least 6 characters"),
});

export default function ResetPassword() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false); 

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    const passwordData = {
      oldPassword: data.oldPassword,
      newPassword: data.newPassword,
    };

    try {
      setLoading(true);

      const response = await AxiosInstance.put(
        endPoints.auth.updatePassword,
        passwordData
      );

      if (response.data.status === true) {
        alert(response.data.message);
        navigate("/");
        reset();
      } else {
        alert(response.data.message);
      }
    } catch (err) {
      console.log("error-update-password", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Update Password</h2>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <div className={styles.formGroup}>
            <label>Old Password</label>
            <input
              type="password"
              placeholder="Enter your old password"
              {...register("oldPassword")}
            />
            {errors.oldPassword && (
              <span className={styles.error}>
                {errors.oldPassword.message}
              </span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label>New Password</label>
            <input
              type="password"
              placeholder="Enter your new password"
              {...register("newPassword")}
            />
            {errors.newPassword && (
              <span className={styles.error}>
                {errors.newPassword.message}
              </span>
            )}
          </div>

          <button
            type="submit"
            className={styles.button}
            disabled={loading}
          >
            {loading ? (
              <div className={styles.loader}></div>
            ) : (
              "Update Password"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}