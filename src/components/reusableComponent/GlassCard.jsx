import Button from "./Button";
import Heading from "./Heading";
import Paragraph from "./Paragraph";
import Title from "./Title";
export default function GlassCard({
  icon,
  title,
  heading,
  description,
  buttonText,
}) {
  return (
    <div className="
      group
      w-full
      rounded-3xl
      border border-white/20
      bg-white/10
      backdrop-blur-xl
      p-8
      shadow-xl
      hover:bg-white/15
      hover:-translate-y-2
      transition-all duration-500
    ">

      {/* Icon */}
      <div className="text-4xl mb-6">
        {icon}
      </div>

      {/* Title */}
      <Title className="text-sm uppercase tracking-widest text-blue-200 mb-3">
        {title}
      </Title>

      {/* Heading */}
      <Heading as="h2" className="text-3xl mb-4">
        {heading}
      </Heading>

      {/* Description */}
      <Paragraph className="mb-8">
        {description}
      </Paragraph>

      {/* Button */}
      <Button className="group-hover:bg-blue-200">
        {buttonText}
      </Button>

    </div>
  );
}