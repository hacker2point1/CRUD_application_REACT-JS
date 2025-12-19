import { yupResolver } from "@hookform/resolvers/yup";
import React from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
// import AxiosInstance from '../../../../api/axios/axios'
import { endPoints } from "../../../../api/endPoint/endPoint";
import { useNavigate, useParams } from "react-router-dom";
import AxiosInstance from "../../../../api/axios/axios";

const schema = yup.object().shape({
  password: yup.string().required(" password is required"),
  confirm_password: yup
    .string()
    .required("enter  your new password")
    .min(6, "Password must be at least 6 charecters"),
});

export default function ResetLink() {
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,

    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });
  const { userId, token } = useParams();
  const onSubmit = async (data) => {
    const updatePasswordData = {
      password: data.password,
      confirm_password: data.confirm_password,
    };
    try {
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
    }
  };

  return (
    <>
      <h1>Choose new Password</h1>
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <label style={{ color: "#FFFF" }}> Password</label>
        <input placeholder=" password" {...register("password")} />
        {errors.password && (
          <span style={{ color: "red" }}>{errors.password.message}</span>
        )}
        <label style={{ color: "#FFFF" }}>confirm Password</label>
        <input
          placeholder="confirm  password"
          {...register("confirm_password")}
        />
        {errors.confirm_password && (
          <span style={{ color: "red" }}>
            {errors.confirm_password.message}
          </span>
        )}

        <input type="submit" value={"Update  Password"} />
      </form>
    </>
  );
}
