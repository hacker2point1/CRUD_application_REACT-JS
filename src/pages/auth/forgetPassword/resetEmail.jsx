import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import AxiosInstance from "../../../../api/axios/axios";
import { endPoints } from "../../../../api/endPoint/endPoint";
import { useNavigate, useParams } from "react-router-dom";
import styles from "./resetEmail.module.css";

const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
});

export default function ResetEmail() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { userId, token } = useParams();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    const resetData = {
      email: data.email,
    };

    try {
      setLoading(true);

      const response = await AxiosInstance.post(
        endPoints.auth.resetEmail,
        resetData,
        `${endPoints.auth.resetLink}/${userId}/${token}`
      );

      if (response.data.status === true) {
        alert(response.data.message);
        navigate("/");
      } else {
        alert(response.data.message);
      }
    } catch {
      console.log("error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h2 className={styles.title}>Reset Email</h2>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          <div className={styles.formGroup}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter registered email"
              {...register("email")}
            />
            {errors.email && (
              <span className={styles.error}>{errors.email.message}</span>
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
              "Send Reset Link"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}