import { InputLabel, type InputLabelProps } from "@mui/material";
import type { ClassesProps } from "../../../types/type";
import classNames from "classnames";

interface LabelProps extends InputLabelProps, ClassesProps {}

const Label = ({ children, customClass, ...props }: LabelProps) => {
  const classes = classNames(`label ${customClass}`);
  return (
    <InputLabel className={classes} {...props}>
      {children}
    </InputLabel>
  );
};

export default Label;
