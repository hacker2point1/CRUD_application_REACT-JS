import { yupResolver } from "@hookform/resolvers/yup";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { endPoints } from "../../../../api/endPoint/endPoint";
import { useNavigate, useParams } from "react-router-dom";
import AxiosInstance from "../../../../api/axios/axios";
import styles from "./resetLink.module.css";

const schema = yup.object().shape({
  password: yup.string().required("password is required"),
  confirm_password: yup
    .string()
    .required("enter your new password")
    .min(6, "Password must be at least 6 characters"),
});

export default function ResetLink() {
  const navigate = useNavigate();
  const { userId, token } = useParams();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    const updatePasswordData = {
      password: data.password,
      confirm_password: data.confirm_password,
    };

    try {
      setLoading(true);

      const response = await AxiosInstance.post(
        `${endPoints.auth.resetLink}/${userId}/${token}`,
        updatePasswordData
      );

      if (response.data.status === true) {
        alert(response.data.message);
        navigate("/");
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
        <h2 className={styles.title}>Choose New Password</h2>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <div className={styles.formGroup}>
            <label>Password</label>
            <input
              type="password"
              placeholder="Enter new password"
              {...register("password")}
            />
            {errors.password && (
              <span className={styles.error}>{errors.password.message}</span>
            )}
          </div>

          <div className={styles.formGroup}>
            <label>Confirm Password</label>
            <input
              type="password"
              placeholder="Confirm password"
              {...register("confirm_password")}
            />
            {errors.confirm_password && (
              <span className={styles.error}>
                {errors.confirm_password.message}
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