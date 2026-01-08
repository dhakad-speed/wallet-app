import classNames from "classnames";
import Text from "./common/text/Text";
import type { ClassesProps } from "../types/type";
import { Backdrop, Card, CardMedia, CardContent } from "@mui/material";
import { speedPreloader } from "./images";
interface IBackdropLoader extends ClassesProps {
  open: boolean;
  text: string;
}
function BackdropLoader({ open, text, customClass }: IBackdropLoader) {
  const classes = classNames("backdrop-loader", customClass);
  return (
    <Backdrop open={open} className={classes}>
      <Card>
        <CardMedia component={"img"} image={speedPreloader} />
        <CardContent>
          <Text variant="h4" fontSize={14} align="center" className="grey-text">
            {text}
          </Text>
        </CardContent>
      </Card>
    </Backdrop>
  );
}

export default BackdropLoader;
