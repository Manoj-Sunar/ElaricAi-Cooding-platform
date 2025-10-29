import React from "react";

type ButtonVariant =
  | "default"
  | "destructive"
  | "outline"
  | "secondary"
  | "ghost"
  | "link";

type ButtonSize = "sm" | "default" | "lg" | "icon";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
}

const Button: React.FC<ButtonProps> = ({
  variant = "default",
  size = "default",
  className = "",
  children,
  ...props
}) => {
  const base =
    "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-all outline-none focus-visible:ring-2 focus-visible:ring-offset-2";

  const variants: Record<ButtonVariant, string> = {
    default:
      " text-black shadow-md  hover:scale-[1.02]",
    destructive:
      " text-white shadow  hover:scale-[1.02]",
    outline:
      "border border-neutral-700 text-neutral-200 bg-transparent  hover:text-white",
    secondary:
      "bg-neutral-800 text-white hover:bg-neutral-700 shadow-sm hover:shadow-md",
    ghost:
      "bg-transparent hover:bg-neutral-800 text-neutral-300 hover:text-white",
    link: "text-amber-400 underline-offset-4 hover:underline",
  };

  const sizes: Record<ButtonSize, string> = {
    sm: "h-8 px-3 text-sm",
    default: "h-9 px-4 text-sm",
    lg: "h-10 px-6 text-base",
    icon: "h-9 w-9 p-0 flex items-center justify-center",
  };

  return (
    <button
      className={`${base} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export { Button };
export default Button;
