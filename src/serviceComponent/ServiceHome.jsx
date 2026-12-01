
import ServiceCard from "../serviceComponent/ServiceCard";
import { services } from "../serviceComponent/services";

export default function ServiceHome() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-16">

      {/* Heading Section */}
      <div className="mb-10 text-center">

        <h1 className="text-4xl font-bold text-gray-900">
          Our Healthcare Services
        </h1>

        <p className="mt-3 text-gray-500">
          Explore our professional healthcare services.
        </p>

      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">

        {services.map((service) => (
          <ServiceCard
            key={service.id}
            icon={service.icon}
            title={service.title}
            description={service.description}
          />
        ))}

      </div>

    </main>
  );
}
