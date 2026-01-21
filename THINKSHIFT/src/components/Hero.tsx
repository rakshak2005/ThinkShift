import americaStreet from "../assets/americastreet2.png";
import dirtystreet from "../assets/dirtystreet1.png";

function Hero() {
  return (
    <section className="relative h-[70vh] md:h-[75vh] lg:h-[80vh] m-4 md:m-6 lg:m-7 rounded-2xl  overflow-hidden  ">
      <div className="absolute inset-0 grid grid-cols-2 ">
        <img
          src={americaStreet}
          className="h-full w-full object-cover"
          alt="Developed city"
        />
        <img
          src={dirtystreet}
          className="h-full w-full object-cover"
          alt="Developing city"
        />
      </div>

      <div className="absolute inset-0 bg-black/50" />

      <div className="relative z-10 h-full flex flex-col items-center justify-center text-white text-center px-4">
        <h1 className="font-mont font-extrabold text-4xl sm:text-5xl md:text-6xl lg:text-7xl">
          THINKSHIFT
        </h1>

        <p className="font-mont font-semibold mt-3 text-base sm:text-lg md:text-2xl opacity-90">
          Change the Lens. Change the Outcome.
        </p>

        <div className="mt-10 sm:mt-12 md:mt-16 flex flex-col sm:flex-row gap-4 sm:gap-15">
          <button className="bg-blue-800 text-white font-bold rounded-lg
    px-8 sm:px-10 md:px-30 py-3 sm:py-4
    text-base sm:text-lg md:text-xl
    transition-all duration-150
    hover:brightness-110
    active:scale-95 active:shadow-inner" onClick={() => {
    document
      .getElementById("lens-cards")
      ?.scrollIntoView({ behavior: "smooth" });
  }}>
            Explore Mindsets →
          </button>

          <button className="bg-white text-black font-bold rounded-lg
    px-8 sm:px-10 md:px-30 py-3 sm:py-4
    text-base sm:text-lg md:text-xl border
    transition-all duration-150
    hover:bg-gray-100
    active:scale-95 active:shadow-inner"
          onClick={() => {
    document
      .getElementById("social-media")
      ?.scrollIntoView({ behavior: "smooth" });
  }}>
            Post Your Thinking
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;
