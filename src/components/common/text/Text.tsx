import { Typography } from "@mui/material";
import type { TTextProps } from "../../../types/type";
import React from "react";
import classNames from "classnames";

const Text: React.FC<TTextProps> = ({ children, customClass, ...props }) => {
  const classes = classNames(`text-wrapper ${customClass}`);
  return (
    <Typography className={classes} {...props}>
      {children}
    </Typography>
  );
};

export default Text;
