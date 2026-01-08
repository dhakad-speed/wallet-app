import { Button } from "@mui/material";
import classNames from "classnames";
import { buttonIcons } from "../images";
import "./button.scss";
import type { ButtonProps } from "@mui/material";
interface IconProps {
  icon?: keyof typeof buttonIcons;
  iconPosition?: "start" | "end";
}

interface TButtonProps extends ButtonProps, IconProps {
  label: string;
}

export default function TButton({
  label,
  icon,
  iconPosition = "start",
  className,
  ...rest
}: TButtonProps) {
  const classes = classNames("button-wrapper", className);

  if (icon && buttonIcons[icon]) {
    if (iconPosition === "start") {
      rest.startIcon = buttonIcons[icon];
    } else {
      rest.endIcon = buttonIcons[icon];
    }
  }

  return (
    <Button className={classes} {...rest}>
      <span className="button-text">{label}</span>
    </Button>
  );
}
