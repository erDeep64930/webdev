
export default function Button({
  children,
  className = "",
  ...props
}) {
  return (
    <button
      className={`
        px-6 py-3 rounded-xl
        bg-white text-gray-900
        font-semibold
        hover:bg-blue-200
        transition-all duration-300
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}