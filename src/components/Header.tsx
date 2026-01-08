import Text from "./common/text/Text";
import { Box } from "@mui/material";
import { logo } from "./images";
import "./../assets/header.scss";
import { speed } from "./messages";

function OptionsHeader() {
  return (
    <Box className="options-header">
      <Box className="options-header-container">
        <Box width={300} display={"flex"} alignItems={"center"}>
          <img className="mr-10" src={logo} alt={speed} />
          <Box>
            <Text
              variant="h6"
              width={147}
              fontSize={18}
              className="font-semiBold"
            >
              {speed}
            </Text>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}

export default OptionsHeader;
