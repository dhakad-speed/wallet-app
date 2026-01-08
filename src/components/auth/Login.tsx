import { Box, Divider } from "@mui/material";
import Input from "../common/input/Input";
import Text from "../common/text/Text";
import { useFormik, type FormikHelpers } from "formik";
import { object, string } from "yup";
import TButton from "../button/Button";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../redux/hooks";
import {
  addCredentials,
  emailAdress,
  emailPlaceHolder,
  invalidEmail,
  loadingInAuth,
  next,
  signInToWallet,
} from "../messages";
import BackdropLoader from "../BackdropLoader";
import { setLoginData } from "../../redux/reducer";
import { useState } from "react";
function Login() {
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const loginDetails = useAppSelector((state) => state.common.loginDetails);
  const [isSubmitting, setIsSubmiting] = useState(false);
  const emailSchema = object({
    email: string().email(invalidEmail).required(invalidEmail),
  });
  const handleVerify = (
    val: { email: string },
    { resetForm }: FormikHelpers<{ email: string }>
  ) => {
    setIsSubmiting(true);
    dispatch(setLoginData({ ...loginDetails, ...val }));

    setTimeout(() => {
      if (val.email) {
        resetForm({ values: { email: "" } });
        navigate("/login-step-two");
        setIsSubmiting(false);
      }
    }, 1000);
  };
  const formik = useFormik({
    initialValues: {
      email: loginDetails.email || "",
    },
    validationSchema: emailSchema,
    onSubmit: handleVerify,
  });
  const {
    values,
    handleChange,
    handleBlur,
    handleSubmit,
    touched,
    errors,
    isValid,
    handleReset,
    dirty,
  } = formik;
  const disabled =
    !isValid || !values.email || !dirty || loginDetails.email === values.email;
  return (
    <>
      <BackdropLoader
        open={isSubmitting}
        text={loadingInAuth}
        customClass="loading"
      />
      <Box component={"form"} onSubmit={handleSubmit}>
        <Text className="font-bold" fontSize={22} marginTop={"24px"}>
          {signInToWallet}
        </Text>
        <Text className="grey-text font-regular" fontSize={14} marginTop={1}>
          {addCredentials}
        </Text>

        <Input
          fullWidth
          showLabel={true}
          label={emailAdress}
          value={values.email}
          type="email"
          onReset={handleReset}
          name="email"
          id="email"
          elementClass="mt-24"
          placeholder={emailPlaceHolder}
          onChange={handleChange}
          onBlur={handleBlur}
          isError={touched.email && Boolean(errors.email)}
        />
        <Divider className="login-divider" />
        <TButton
          variant="contained"
          type="submit"
          className="common-button"
          fullWidth
          label={next}
          disabled={disabled}
        />
      </Box>
    </>
  );
}

export default Login;
