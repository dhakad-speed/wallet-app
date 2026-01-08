import { Box } from "@mui/material";
import Text from "../common/text/Text";
import "./../../assets/getStarted.scss";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

import {
  continueWithEmail,
  continueWithGoogle,
  userFirstName,
  welcomeBack,
} from "../messages";
import TButton from "../button/Button";
import BackdropLoader from "../BackdropLoader";
import CommonAuthHeader from "../auth/CommonAuthHeader";

function OptionsGetStarted() {
  const navigate = useNavigate();
  const [shouldRenderLogin, setShouldRenderLogin] = useState(true);
  return (
    <>
      <CommonAuthHeader isBackButton={false}>
        <Box display={"flex"} flexDirection={"column"} gap="24px">
          <Text textAlign={"center"} fontFamily={"Inter-Bold"} fontSize={28}>
            {welcomeBack} {""}
            {userFirstName}
          </Text>
          <TButton
            icon="google"
            className="button-with-icon"
            label={continueWithGoogle}
          />
          <TButton
            icon="email"
            onClick={() =>
              shouldRenderLogin ? navigate("/login") : navigate("/register")
            }
            className="button-with-icon"
            label={continueWithEmail}
          />
        </Box>
      </CommonAuthHeader>
      <BackdropLoader
        text="Loading..."
        customClass="loading-signIn"
        open={false}
      />
    </>
  );
}

export default OptionsGetStarted;
