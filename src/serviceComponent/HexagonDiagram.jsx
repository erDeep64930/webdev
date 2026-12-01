
const cards = [
  {
    id: 1,
    icon: "▣",
    title: "Skill",
    description: "Add your description here",
    color: "#344B78",
  },
  {
    id: 2,
    icon: "✦",
    title: "Mind",
    description: "Add your description here",
    color: "#D5BC55",
  },
  {
    id: 3,
    icon: "◎",
    title: "Heart",
    description: "Add your description here",
    color: "#B65D80",
  },
  {
    id: 4,
    icon: "♧",
    title: "Hope",
    description: "Add your description here",
    color: "#176F62",
  },
  {
    id: 5,
    icon: "◇",
    title: "Faith",
    description: "Add your description here",
    color: "#C58D70",
  },
];

const positions = [
  "md:col-start-2",
  "md:col-start-4",
  "md:col-start-1",
  "md:col-start-3",
  "md:col-start-5",
];

function HexagonCard({ card, position }) {
  return (
    <div
      className={`relative mx-auto h-[250px] w-[190px] ${position}`}
      style={{ color: card.color }}
    >
      {/* Hexagon border */}
      <svg
        viewBox="0 0 200 260"
        className="absolute inset-0 h-full w-full"
        fill="white"
      >
        <polygon
          points="100,5 195,65 195,195 100,255 5,195 5,65"
          stroke="currentColor"
          strokeWidth="3"
          strokeLinejoin="round"
        />
      </svg>

      {/* Card content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center">
        <span className="mb-2 text-2xl">
          {card.icon}
        </span>

        <h3 className="text-lg font-bold text-gray-700">
          {card.title}
        </h3>

        <p className="mt-3 text-xs leading-6 text-gray-500">
          {card.description}
        </p>
      </div>
    </div>
  );
}

export default function HexagonDiagram() {
  return (
    <section className="min-h-screen bg-white px-4 py-16">
      <div className="relative mx-auto max-w-[950px]">

        {/* Connecting rounded rectangle */}
        <svg
          viewBox="0 0 950 510"
          preserveAspectRatio="none"
          className="pointer-events-none absolute left-0 top-0 hidden h-full w-full md:block"
        >
          <path
            d="M 120 110
               H 830
               Q 890 110 890 170
               V 390
               Q 890 450 830 450
               H 120
               Q 60 450 60 390
               V 170
               Q 60 110 120 110"
            fill="none"
            stroke="#C88DA4"
            strokeWidth="3"
          />
        </svg>

        {/* Cards */}
        <div className="relative grid grid-cols-1 gap-y-6 md:grid-cols-6 md:gap-y-[-10px]">

          {cards.map((card, index) => (
            <div
              key={card.id}
              className={`
                ${positions[index]}
                md:col-span-2
                ${index < 2 ? "md:mb-[-15px]" : ""}
              `}
            >
              <HexagonCard card={card} />
            </div>
          ))}

        </div>
      </div>
    </section>
  );
}
