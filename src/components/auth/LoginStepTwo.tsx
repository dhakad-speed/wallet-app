import { useNavigate } from "react-router-dom";
import { useAppSelector } from "../../redux/hooks";
import { Box, Divider } from "@mui/material";
import Input from "../common/input/Input";
import TButton from "../button/Button";
import { object, string } from "yup";
import {
  emailAdress,
  signInToWallet,
  addCredentials,
  next,
  password,
  passwordPlaceHolder,
  signIn,
} from "../messages";
import Text from "../common/text/Text";
import { useFormik } from "formik";
import { useEffect } from "react";
function LoginStepTwo() {
  const navigate = useNavigate();
  const passwordSchema = object({
    password: string()
      .required()
      .min(8, "password should be minimum 8 characters"),
  });
  const loginDetails = useAppSelector((state) => state.common.loginDetails);
  const handleLogin = () => {};
  const formik = useFormik({
    initialValues: {
      password: "",
    },
    validationSchema: passwordSchema,
    onSubmit: handleLogin,
  });
  console.log(loginDetails.email);
  const { handleSubmit, handleChange, handleBlur, values, dirty, isValid } =
    formik;
  useEffect(() => {
    if (!loginDetails.email) {
      navigate(-1);
    }
  }, []);
  const disabled = !isValid || !dirty;
  console.log(disabled);
  return (
    <>
      <Box component={"form"} onSubmit={handleSubmit}>
        <Text className="font-bold" fontSize={22} marginTop={"24px"}>
          {signInToWallet}
        </Text>
        <Text className="grey-text font-regular" fontSize={14} marginTop={1}>
          {addCredentials}
        </Text>

        <Input
          fullWidth
          elementClass="mt-24"
          showLabel
          label={emailAdress}
          value={loginDetails.email}
          name="email"
          id="email"
          disabled={true}
        />
        <Input
          fullWidth
          label={password}
          elementClass="mt-16"
          showLabel
          value={values.password}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder={passwordPlaceHolder}
          name="password"
          id="password"
        />
        <Divider className="login-divider" />
        <TButton
          type="submit"
          fullWidth
          label={signIn}
          disabled={disabled}
          className="common-button"
        />
      </Box>
    </>
  );
}

export default LoginStepTwo;
