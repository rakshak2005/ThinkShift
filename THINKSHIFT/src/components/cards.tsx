import { useNavigate } from "react-router-dom";

type Card = {
  title: string;
  subtitle: string;
  image: string;
  badge: string;
  accent: string;
  route?: string;
};

const cards: Card[] = [
  {
    title: "Developed-Countries Thinking",
    subtitle: "Developing-Countries Problems -> Developed-Countries Solution",
    image:
      "https://images.unsplash.com/photo-1531819177115-428566ccfb50?w=500&auto=format&fit=crop&q=60",
    badge: "🌍",
    accent: "from-blue-700 to-blue-500",
    route: "/developed-thinking", 
  },
  {
    title: "Winners / billionaire Mindset Thinking",
    subtitle: "Your Problems -> Winners type solution",
    image:
      "https://images.unsplash.com/photo-1630227086336-b0f3440702cd?w=500&auto=format&fit=crop&q=60",
    badge: "🏆",
    accent: "from-yellow-600 to-yellow-500",
  },
  {
    title: "Problem Reframing",
    subtitle: "Change the Question, Change Answer",
    image:
      "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcwjkNR7cTOQNWwRI2NqLw-f3MkkNAaDXJmA&s",
    badge: "🔁",
    accent: "from-teal-700 to-teal-500",
  },
];

function Cards() {
  const navigate = useNavigate();

  return (
    <section
      id="lens-cards"
      className="w-full max-w-[200vh] mx-auto px-4"
    >
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) => (
          <div
            key={card.title}
            onClick={() => card.route && navigate(card.route)}
            className={`group rounded-2xl overflow-hidden bg-white shadow-md transition
              ${
                card.route
                  ? "cursor-pointer hover:shadow-xl hover:scale-[1.02]"
                  : "opacity-70 cursor-not-allowed"
              }
            `}
          >
            <div className="relative h-[50vh]">
              <img
                src={card.image}
                alt={card.title}
                className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
              />

              <div
                className={`absolute top-0 left-0 right-0 p-4 bg-gradient ${card.accent}`}
              >
                <div className="flex items-center gap-2 text-white">
                  <span className="text-2xl">{card.badge}</span>
                  <h3 className="text-lg font-bold">
                    {card.title}
                  </h3>
                </div>
                <p className="text-sm text-white/90 mt-1">
                  {card.subtitle}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Cards;
