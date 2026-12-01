import GlassCard from "./GlassCard";
import { cardData } from "./cardsData";

const ShowCase = () => {
  return (
    <div>
      <main
        className="
      min-h-screen
      bg-gradient-to-br
      from-slate-950
      via-indigo-950
      to-purple-950
      px-6 py-20
    "
      >
        <div className="max-w-7xl mx-auto">
          {/* Section Heading */}
          <div className="text-center mb-16">
            <h1
              className="
            text-4xl md:text-6xl
            font-bold text-white mb-5
          "
            >
              Reusable Components
            </h1>

            <p className="text-gray-300 text-lg">
              Learn once, build multiple times.
            </p>
          </div>

          {/* Cards Grid */}
          <div
            className="
          grid
          grid-cols-1
          md:grid-cols-2
          lg:grid-cols-3
          gap-8
        "
          >
            {cardData.map((card) => (
              <GlassCard
                key={card.id}
                icon={card.icon}
                title={card.title}
                heading={card.heading}
                description={card.description}
                buttonText={card.buttonText}
              />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
};

export default ShowCase;
