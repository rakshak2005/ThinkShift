import { useState } from "react";

type ThinkingType =
  | "all"
  | "developed"
  | "winner"
  | "reframing"
  | "principles";

type Post = {
  id: number;
  type: Exclude<ThinkingType, "all">;
  question: string;
  answer: string;
  likes: number;
};

const initialPosts: Post[] = [
  {
    id: 1,
    type: "reframing",
    question: "How might we reduce food waste?",
    answer: "Shift from bulk buying to demand-aware kitchens.",
    likes: 265,
  },
  {
    id: 2,
    type: "winner",
    question: "Why did my productivity suddenly improve?",
    answer: "Time-blocking removed decision fatigue.",
    likes: 312,
  },
  {
    id: 3,
    type: "developed",
    question: "In my area in Bangalore, roads are broken and garbage keeps piling up",
    answer: "Standardize underground utilities so roads are dug only once in 20–30 years Use sensor-based garbage bins that signal pickup before overflow Municipal contracts tied to outcome metrics, not activity no payment if road quality drops",
    likes: 198,
  },
  {
    id: 4,
    type: "developed",
    question: "Traffic is increasing every year even after building new roads.",
    answer: "Design cities around mixed-use zoning (work + living nearby),Incentivize remote work and staggered office timings,Invest in public transport reliability, not road width",
    likes: 198,
  },
  {
    id: 4,
    type: "principles",
    question: "Why do most habits fail?",
    answer: "They fight identity instead of reinforcing it.",
    likes: 176,
  },
  {
    id: 5,
    type: "winner",
    question: "Why do billionaires read so much?",
    answer: "Reading compounds decision quality over time.",
    likes: 241,
  },
];

const typeStyles: Record<ThinkingType, string> = {
  all: "bg-gray-200 text-gray-800",
  developed: "bg-blue-600 text-white",
  winner: "bg-yellow-500 text-black",
  reframing: "bg-teal-600 text-white",
  principles: "bg-purple-600 text-white",
};

const typeLabels: Record<ThinkingType, string> = {
  all: "All",
  developed: "Developed Thinking",
  winner: "Winner Mindset",
  reframing: "Problem Reframing",
  principles: "First Principles",
};

function SocialMedia() {
  const [activeType, setActiveType] = useState<ThinkingType>("all");
  const [posts, setPosts] = useState(initialPosts);
  const [likedPosts, setLikedPosts] = useState<Set<number>>(new Set());

  const toggleLike = (id: number) => {
    setPosts((prev) =>
      prev.map((post) =>
        post.id === id
          ? {
              ...post,
              likes: likedPosts.has(id)
                ? post.likes - 1
                : post.likes + 1,
            }
          : post
      )
    );

    setLikedPosts((prev) => {
      const updated = new Set(prev);
      updated.has(id) ? updated.delete(id) : updated.add(id);
      return updated;
    });
  };

  const filteredPosts =
    activeType === "all"
      ? posts
      : posts.filter((post) => post.type === activeType);

  return (
    <section id ="social-media" className="w-full max-w-7xl mx-auto px-4 ">
      <div className="flex flex-wrap justify-center gap-3 mb-10">
        {(Object.keys(typeLabels) as ThinkingType[]).map((type) => (
          <button
            key={type}
            onClick={() => setActiveType(type)}
            className={`px-5 py-2 rounded-full font-semibold transition ${
              typeStyles[type]
            } ${
              activeType === type
                ? "ring-2 ring-offset-2 ring-gray-400"
                : "opacity-80 hover:opacity-100"
            }`}
          >
            {typeLabels[type]}
          </button>
        ))}
      </div>

      <div className="max-h-[90vh] overflow-y-auto space-y-6 pr-1">
        {filteredPosts.map((post) => {
          const liked = likedPosts.has(post.id);

          return (
            <div
              key={post.id}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition p-5 flex flex-col gap-4"
            >
              <div className="flex items-center justify-between">
                <span
                  className={`text-xs font-semibold px-3 py-1 rounded-full ${
                    typeStyles[post.type]
                  }`}
                >
                  {typeLabels[post.type]}
                </span>
                <span className="text-xs text-gray-400">Anonymous</span>
              </div>

              <div>
                <p className="text-gray-900 font-semibold text-base sm:text-lg">
                  {post.question}
                </p>
                <p className="mt-2 text-gray-700 text-sm sm:text-base leading-relaxed">
                  {post.answer}
                </p>
              </div>

              <button
                onClick={() => toggleLike(post.id)}
                className={`flex items-center gap-2 text-sm font-medium w-fit ${
                  liked ? "text-blue-600" : "text-gray-500"
                }`}
              >
                <img
                  src={
                    liked
                      ? "https://cdn-icons-png.flaticon.com/512/889/889221.png"
                      : "https://cdn-icons-png.flaticon.com/512/126/126473.png"
                  }
                  className="w-5 h-5"
                />
                <span>{post.likes}</span>
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}

export default SocialMedia;
