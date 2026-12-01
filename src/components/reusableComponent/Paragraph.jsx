
export default function Paragraph({
  children,
  className = "",
}) {
  return (
    <p className={`text-gray-300 leading-7 ${className}`}>
      {children}
    </p>
  );
}

// <Paragraph className="text-lg">
  // Learn modern web development with practical projects.
// </Paragraph>