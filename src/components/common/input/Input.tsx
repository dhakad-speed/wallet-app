import { forwardRef, useState, type FC } from "react";
import classNames from "classnames";
import { InputBase, Box, InputAdornment } from "@mui/material";
import VisibilityIcon from "@mui/icons-material/Visibility";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import type { InputBaseProps } from "@mui/material";
import Label from "../label/Label";
import type { ClassesProps } from "../../../types/type";

interface InputProps extends InputBaseProps, ClassesProps {
  showLabel?: boolean;
  label?: string;
  type?: string;
  isError?: boolean;
  isPasswordVisible?: boolean;
  value?: string;
}
const Input: FC<InputProps> = forwardRef(
  (
    {
      showLabel,
      fullWidth,
      label,
      type = "text",
      isError,
      isPasswordVisible,
      value,
      customClass,
      elementClass,
      ...props
    },
    ref
  ) => {
    const [inputType, setInputType] = useState("password");
    const toggleShowPassword = () => {
      if (inputType === "password") {
        setInputType("text");
      } else {
        setInputType("password");
      }
    };
    const clasess = classNames(`common-input ${customClass}`);
    const elementClasess = classNames(`input-element ${elementClass}`);
    return (
      <Box className={elementClasess}>
        {showLabel && <Label className="input-label">{label}</Label>}
        <InputBase
          className={clasess}
          error={isError}
          value={value}
          type={isPasswordVisible ? inputType : type}
          fullWidth={fullWidth}
          {...props}
          inputRef={ref}
          endAdornment={
            props?.endAdornment
              ? props.endAdornment
              : isPasswordVisible &&
                value && (
                  <InputAdornment
                    className="password-visibility-icon"
                    position="end"
                  >
                    {inputType === "text" ? (
                      <VisibilityOffIcon onClick={toggleShowPassword} />
                    ) : (
                      <VisibilityIcon onClick={toggleShowPassword} />
                    )}
                  </InputAdornment>
                )
          }
        />
      </Box>
    );
  }
);

export default Input;
