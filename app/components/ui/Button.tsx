import Link from "next/link";

type ButtonProps = {
  children: React.ReactNode;
  href?: string;
  variant?: "primary" | "secondary" | "danger";
  className?: string;
};

export default function Button({
  children,
  href,
  variant = "primary",
  className = "",
}: ButtonProps) {

  const styles = {
    primary:
      "bg-blue-600 hover:bg-blue-700 text-white",

    secondary:
      "border border-slate-300 bg-white hover:bg-slate-100 text-slate-900",

    danger:
      "bg-red-600 hover:bg-red-700 text-white",
  };

  const classes = `
    inline-flex
    items-center
    justify-center
    rounded-2xl
    px-6
    py-3
    font-bold
    transition
    duration-200
    ${styles[variant]}
    ${className}
  `;

  if (href) {
    return (
      <Link
        href={href}
        className={classes}
      >
        {children}
      </Link>
    );
  }

  return (
    <button className={classes}>
      {children}
    </button>
  );
}