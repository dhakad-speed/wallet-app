import { Box } from "@mui/material";
import OptionsMain from "./OptionsMain";

function OptionsLayout() {
  return (
    <Box
      sx={{
        position: "relative",
        minHeight: "calc(100vh - 61px)",
        height: "100%",
      }}
    >
      <Box className="options-container">
        <OptionsMain />
      </Box>
    </Box>
  );
}

export default OptionsLayout;
