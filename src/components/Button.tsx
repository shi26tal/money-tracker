import type { ButtonProps } from "../types/Type"

const Button = ({label,variant, className = "" , type = "button", disabled, onClick}: ButtonProps) => {

    const baseStyles = "py-2 px-3 md:px-4 text-xs md:text-sm rounded-lg transition";
    const variants = {
    primary: "bg-primary text-white hover:bg-primary-container",
    outline: "bg-white text-primary border border-border hover:bg-background",
  };
  return (
    <button type={type} onClick={onClick} disabled={disabled} className={`${baseStyles} ${variants[variant]} ${className}`}>
        {label}
    </button>
  )
}

export default Button