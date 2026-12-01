
export default function Title({
  children,
  as: Tag = "h3",
  className = "",
}) {
  return (
    <Tag className={`font-semibold text-white ${className}`}>
      {children}
    </Tag>
  );
}