type BadgeProps = {
  children: React.ReactNode;
  color?: "blue" | "green" | "yellow" | "red";
};

export default function Badge({
  children,
  color = "blue",
}: BadgeProps) {

  const colors = {
    blue: "bg-blue-50 text-blue-700",
    green: "bg-green-50 text-green-700",
    yellow: "bg-yellow-50 text-yellow-700",
    red: "bg-red-50 text-red-700",
  };

  return (
    <span
      className={`
        rounded-full
        px-4
        py-2
        text-sm
        font-bold
        ${colors[color]}
      `}
    >
      {children}
    </span>
  );
}