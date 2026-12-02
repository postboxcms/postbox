import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { useWebCSS } from "@ui/hooks/css";

export const ClassicButton = (props) => {
    const classes = useWebCSS();
    const { icon, color, fullWidth, sx, className = "", children, ...buttonProps } = props;

    return (
        <button
            {...buttonProps}
            className={`${classes.primaryButton} ${fullWidth ? "w-full" : ""} ${className} text-uppercase ${color === "primary" ? "bg-indigo-600 text-white hover:bg-indigo-700" : color === "secondary" ? "bg-slate-100 text-slate-900 hover:bg-slate-200" : ""}`}
        >
            {icon && <FontAwesomeIcon size="lg" icon={icon} />}
            {children}
        </button>
    );
};

export default ClassicButton;
