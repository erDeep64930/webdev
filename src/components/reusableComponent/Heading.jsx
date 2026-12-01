
export default function Heading({
  children,
  as: Tag = "h1",
  className = "",
}) {
  return (
    <Tag className={`font-bold tracking-tight ${className}`}>
      {children}
    </Tag>
  );
}

// children: Receives the text or JSX inside the component.
// as: Determines which HTML heading tag to render.
// Tag = "h1": H1 is the default.
// className: Allows us to customize styling from the parent.



// <Heading as="h1" className="text-4xl text-white">
  // Build Your Future
// </Heading>