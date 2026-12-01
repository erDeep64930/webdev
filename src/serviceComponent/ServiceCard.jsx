
const ServiceCard = ({ title, description, icon }) => {
  return (
    <div className="rounded-2xl border border-gray-200 p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

      <div className="mb-4 text-3xl">
        {icon}
      </div>

      <h3 className="mb-3 text-xl font-bold text-gray-900">
        {title}
      </h3>

      <p className="text-sm leading-7 text-gray-600">
        {description}
      </p>

    </div>
  );
};

export default ServiceCard;

