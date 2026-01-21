type Card = {
  title: string;
  subtitle: string;
  image: string;
  badge: string;
  accent: string;
};

const cards: Card[] = [
  {
    title: "Developed-Countries Thinking",
    subtitle: "Developing-Countries Problems -> Developed-Countries Solution ",
    image: "https://images.unsplash.com/photo-1531819177115-428566ccfb50?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNpdHklMjBuaWdodHxlbnwwfHwwfHx8MA%3D%3D",
    badge: "🌍",
    accent: "from-blue-700 to-blue-500",
  },
  {
    title: "Winners / billionaire Mindset Thinking",
    subtitle: "Your Problems -> Winners type solution",
    image: "https://images.unsplash.com/photo-1630227086336-b0f3440702cd?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8OHx8YmlsbGlvbmFpcmUlMjBsaWZlc3R5bGUlMjB3aXRoJTIwamV0JTIwYW5kJTIwY2Fyc3xlbnwwfHwwfHx8MA%3D%3D",
    badge: "🏆",
    accent: "from-yellow-600 to-yellow-500",
  },
  {
    title: "Problem Reframing",
    subtitle: "Change the Question, Change Answer",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcwjkNR7cTOQNWwRI2NqLw-f3MkkNAaDXJmA&s",
    badge: "🔁",
    accent: "from-teal-700 to-teal-500",
  },
];

function Cards() {
  return (

    <section  id="lens-cards" className="  w-full max-w-[200vh] mx-auto px-4 ">
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3  " >
        {cards.map((card) => (
          <div
            key={card.title}
            className="group rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-xl transition"
          >
            <div className="relative h-[50vh]">
              <img
                src={card.image}
                className="h-full w-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div
                className={`absolute top-0 left-0 right-0 p-4 bg-gradient-to-r ${card.accent}`}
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
