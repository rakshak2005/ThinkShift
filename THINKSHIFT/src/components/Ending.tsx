function Ending() {
  return (
    <section className="w-full bg-gradient-to-b from-white to-gray-100 mt-10">
      <div className="max-w-7xl mx-auto px-6 pb-20">
        <div className="flex flex-col items-center text-center gap-6">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-gray-900">
            This wasn’t built to impress.
          </h2>

          <p className="text-base sm:text-lg md:text-xl text-gray-700 max-w-3xl leading-relaxed">
            It was built to question how we think, how we solve problems,
            and how outcomes change when the lens changes.
          </p>

          <p className="text-sm sm:text-base text-gray-500 max-w-2xl">
            ThinkShift is an experiment in mindset design — blending systems thinking,
            first principles, and real-world constraints into one place.
          </p>
             <div className="flex flex-col sm:flex-row items-center gap-6">
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full overflow-hidden border border-gray-300 shadow-sm">
                <img
                  src="https://media.licdn.com/dms/image/v2/D5603AQH_1CGY08wXMQ/profile-displayphoto-shrink_200_200/B56Zf4Bu3AHQAY-/0/1752212897709?e=1770854400&v=beta&t=JwkMt1kRYIoPKTBf76xtShw9rj1h4FqKrJ-5Tqalih4"
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="text-center sm:text-left max-w-xl">
                <h3 className="text-lg sm:text-xl font-semibold text-gray-900">
                  Thought & Built by Rakshak Patel
                </h3>

                <p className="mt-2 text-sm sm:text-base text-gray-600 leading-relaxed">
                  I build systems that challenge default thinking — focusing on how
                  problems are framed, not just how they are solved.
                </p>
              </div>
            </div>
          <div className="mt-10 flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
            <a
              href="https://www.linkedin.com/in/rakshak-patel-v-12b2b624a/"
              target="_blank"
              className="px-6 py-3 rounded-full bg-blue-600 text-white font-semibold hover:bg-blue-700 transition"
            >
              LinkedIn
            </a>

            <a
              href="mailto:rakshakpatel2005@@gmail.com"
              className="px-6 py-3 rounded-full bg-gray-900 text-white font-semibold hover:bg-black transition"
            >
              Gmail
            </a>

            <a
              href="https://www.instagram.com/rakshak_2005?igsh=MWwycGNueTR4MWxhbQ%3D%3D&utm_source=qr"
              target="_blank"
              className="px-6 py-3 rounded-full bg-pink-500 text-white font-semibold hover:bg-pink-600 transition"
            >
              Instagram
            </a>

            <a
              href="https://my-updated-portfolio-k5jc.vercel.app/"
              target="_blank"
              className="px-6 py-3 rounded-full bg-white border border-gray-300 text-gray-900 font-semibold hover:bg-gray-100 transition"
            >
              Portfolio
            </a>
          </div>

          <div className="mt-16 border-t border-gray-300 w-full pt-10 flex flex-col items-center gap-8">
           

            <div className="text-center">
              <p className="text-sm text-gray-500">
                Built with curiosity, intention, and respect for thinking deeply.
              </p>
              <p className="text-sm text-gray-600 mt-1 font-medium">
                — Rakshak Patel
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Ending;
