

import {
  MessageSquare,
  SquarePen,
  Link2,
  Zap,
  ArrowRight,
} from "lucide-react";

const cardData = [
  {
    title: "Ask anything",
    description:
      "Let users quickly find answers to their questions without having to search through multiple sources.",
    icon: MessageSquare,
    color: "bg-purple-500",
    border: "from-cyan-400 via-blue-500 to-transparent",
  },
  {
    title: "Improve everyday",
    description:
      "The app uses natural language processing to understand user queries and provide accurate and relevant responses.",
    icon: SquarePen,
    color: "bg-amber-400",
    border: "from-amber-400 via-orange-400 to-transparent",
  },
  {
    title: "Connect everywhere",
    description:
      "Connect with the AI chatbot from anywhere, on any device, making it more accessible and convenient.",
    icon: Link2,
    color: "bg-green-400",
    border: "from-purple-400 via-fuchsia-500 to-transparent",
  },
  {
    title: "Fast responding",
    description:
      "Let users quickly find answers to their questions without having to search through multiple sources.",
    icon: Zap,
    color: "bg-red-400",
    border: "from-lime-400 via-green-400 to-transparent",
  },
  {
    title: "Ask anything",
    description:
      "Let users quickly find answers to their questions without having to search through multiple sources.",
    icon: MessageSquare,
    color: "bg-purple-500",
    border: "from-pink-400 via-red-400 to-transparent",
  },
];

const FeatureCards = () => {
  return (
    <section className="min-h-screen bg-[#09090b] px-6 py-16">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">

        {cardData.map((card, index) => {
          const Icon = card.icon;

          return (
            <div
              key={index}
              className={`group rounded-[22px] bg-gradient-to-br ${card.border} p-[1px] transition-all duration-500 hover:-translate-y-2 hover:shadow-xl`}
            >
              {/* Inner Card */}
              <div className="flex min-h-[240px] flex-col rounded-[21px] bg-[#0c0b12] p-5">

                {/* Title */}
                <h3 className="text-base font-semibold tracking-tight text-white">
                  {card.title}
                </h3>

                {/* Description */}
                <p className="mt-3 text-[12px] leading-5 text-gray-400">
                  {card.description}
                </p>

                {/* Bottom section */}
                <div className="mt-auto flex items-center justify-between pt-8">

                  {/* Icon */}
                  <div
                    className={`flex h-9 w-9 items-center justify-center rounded-xl ${card.color} transition-transform duration-300 group-hover:scale-110`}
                  >
                    <Icon size={17} className="text-black" />
                  </div>

                  {/* Explore */}
                  <button className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-wide text-white">
                    Explore more
                    <ArrowRight
                      size={14}
                      className="transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </button>

                </div>
              </div>
            </div>
          );
        })}

      </div>
    </section>
  );
};

export default FeatureCards;
