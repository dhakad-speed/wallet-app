import type { ReactNode } from "react";
import { logoWithName } from "../images";
import { Box } from "@mui/material";
import TButton from "../button/Button";
import { useNavigate } from "react-router-dom";
interface commonProps {
  children: ReactNode;
  isBackButton: boolean;
}

function CommonAuthHeader({ children, isBackButton }: commonProps) {
  const navigate = useNavigate();
  return (
    <Box className="wallet-wrapper">
      <Box className="logo-with-name">
        <img src={logoWithName} alt="logo-with-name" height={36} width={128} />
      </Box>
      <Box className="wallet-container">
        <Box marginInline={"20px"}>
          {isBackButton && (
            <TButton
              onClick={() => navigate(-1)}
              disableElevation
              disableFocusRipple
              disableRipple
              disableTouchRipple
              icon="back"
              label="Back"
              className="common-icon-text"
            />
          )}
          {children}
        </Box>
      </Box>
    </Box>
  );
}

export default CommonAuthHeader;
