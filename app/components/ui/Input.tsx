type InputProps = {
  placeholder?: string;
  type?: string;
  className?: string;
};

export default function Input({
  placeholder = "",
  type = "text",
  className = "",
}: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className={`
        w-full
        rounded-2xl
        border
        border-slate-200
        bg-white
        px-5
        py-4
        outline-none
        transition
        focus:border-blue-600
        focus:ring-2
        focus:ring-blue-100
        ${className}
      `}
    />
  );
}