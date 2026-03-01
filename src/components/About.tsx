import { FaTrophy, FaStar, FaCrown } from "react-icons/fa";

export default function About() {
  return (
    <section className="py-40 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden">

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Refined Header */}
        <div className="text-center mb-32 animate-fade-in">
          <span className="block text-micro text-[#c5b358] tracking-[0.3em] uppercase mb-6">
            The Philosophy
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F5F5F0] mb-8 leading-tight">
            Cultivating <i className="text-[#c5b358]">Excellence</i>
          </h2>
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#c5b358]/50 to-transparent mx-auto mb-10"></div>
          <p className="text-lg lg:text-xl text-[#d1d5db] font-light max-w-3xl mx-auto leading-relaxed text-balance">
            Where legendary musicians are crafted through meticulous mentorship,
            unwavering discipline, and an environment designed for profound artistry.
          </p>
        </div>

        {/* Elegant Grid */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">

          <div className="group card-elegant p-12 flex flex-col items-center text-center">
            <div className="mb-10 text-[#c5b358] opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700">
              <FaCrown className="text-3xl" />
            </div>
            <h3 className="text-xl font-display text-[#F5F5F0] mb-6 tracking-wide uppercase">
              Master Instructors
            </h3>
            <p className="text-[#9ca3af] font-light leading-relaxed mb-8 flex-grow">
              Train intimately under internationally acclaimed virtuosos and generational talents.
            </p>
            <div className="flex gap-2 text-[#c5b358]/40">
              <FaStar className="text-xs" />
              <FaStar className="text-xs" />
              <FaStar className="text-xs" />
            </div>
          </div>

          <div className="group card-elegant p-12 flex flex-col items-center text-center translate-y-0 md:translate-y-12">
            <div className="mb-10 text-[#c5b358] opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700">
              <FaStar className="text-3xl" />
            </div>
            <h3 className="text-xl font-display text-[#F5F5F0] mb-6 tracking-wide uppercase">
              Bespoke Curriculum
            </h3>
            <p className="text-[#9ca3af] font-light leading-relaxed mb-8 flex-grow">
              Highly personalized trajectories crafted exclusively around your distinct musical identity.
            </p>
            <div className="flex gap-2 text-[#c5b358]/40">
              <FaStar className="text-xs" />
              <FaStar className="text-xs" />
              <FaStar className="text-xs" />
            </div>
          </div>

          <div className="group card-elegant p-12 flex flex-col items-center text-center">
            <div className="mb-10 text-[#c5b358] opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all duration-700">
              <FaTrophy className="text-3xl" />
            </div>
            <h3 className="text-xl font-display text-[#F5F5F0] mb-6 tracking-wide uppercase">
              Global Prestige
            </h3>
            <p className="text-[#9ca3af] font-light leading-relaxed mb-8 flex-grow">
              Our prodigies command the world&apos;s most revered stages and concert halls.
            </p>
            <div className="flex gap-2 text-[#c5b358]/40">
              <FaStar className="text-xs" />
              <FaStar className="text-xs" />
              <FaStar className="text-xs" />
            </div>
          </div>

        </div>

        {/* Subtle separator */}
        <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent mt-32 mb-20 animate-reveal"></div>

        {/* Minimalist Stats Section */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center animate-reveal" style={{ animationDelay: '0.8s' }}>
          <div>
            <div className="text-5xl sm:text-7xl font-display font-light text-[#F5F5F0] mb-4 tracking-tighter">15</div>
            <div className="text-micro text-[#8a7a3b]">Years Heritage</div>
          </div>
          <div>
            <div className="text-5xl sm:text-7xl font-display font-light text-[#F5F5F0] mb-4 tracking-tighter">50</div>
            <div className="text-micro text-[#8a7a3b]">Global Laureates</div>
          </div>
          <div>
            <div className="text-5xl sm:text-7xl font-display font-light text-[#c5b358] mb-4 tracking-tighter">99<span className="text-3xl">%</span></div>
            <div className="text-micro text-[#8a7a3b]">Placement Rate</div>
          </div>
          <div>
            <div className="text-5xl sm:text-7xl font-display font-light text-[#F5F5F0] mb-4 tracking-tighter">12</div>
            <div className="text-micro text-[#8a7a3b]">Master Studios</div>
          </div>
        </div>

      </div>
    </section>
  );
}
