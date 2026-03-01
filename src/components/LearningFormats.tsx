import { FaHome, FaSchool, FaStar, FaGem } from "react-icons/fa";

export default function LearningFormats() {
  const formats = [
    {
      title: "Elite Academy",
      subtitle: "In-Person Masterclasses",
      icon: FaSchool,
      badge: "The Standard",
      features: [
        "State-of-the-art acoustic chambers",
        "1-on-1 virtuoso instruction",
        "Curated ensemble performances",
        "Quarterly private showcases",
        "Lifetime alumni society access",
      ],
      cta: "Inquire Availability",
    },
    {
      title: "Concierge Sessions",
      subtitle: "At-Home Exclusive Training",
      icon: FaHome,
      badge: "By Invitation",
      features: [
        "Personalized in-home coaching",
        "Unrestricted scheduling flexibility",
        "Premium international instructor roster",
        "Direct artist mentorship",
        "Private studio architectural consultation",
      ],
      cta: "Request Portfolio",
    },
    {
      title: "Foundation Elite",
      subtitle: "Beginner Mastery Track",
      icon: FaStar,
      badge: "The Genesis",
      features: [
        "Absolute fundamentals for prodigies",
        "Intimate mastery cohorts (max 3)",
        "Monthly aesthetic evaluations",
        "Accelerated pathway to Academy",
        "Comprehensive theoretical foundation",
      ],
      cta: "Commence Journey",
    },
  ];

  return (
    <section id="formats" className="py-40 px-4 sm:px-6 lg:px-8 bg-[#030303] relative overflow-hidden">

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Refined Header */}
        <div className="text-center mb-32 animate-fade-in">
          <span className="block text-micro text-[#c5b358] tracking-[0.3em] uppercase mb-6 flex items-center justify-center gap-4">
            <span className="w-8 h-[1px] bg-[#c5b358]/50"></span>
            The Experience
            <span className="w-8 h-[1px] bg-[#c5b358]/50"></span>
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F5F5F0] mb-8 leading-tight">
            Curated <span className="text-[#c5b358]">Pathways</span>
          </h2>
          <p className="text-lg lg:text-xl text-[#d1d5db] font-light max-w-2xl mx-auto leading-relaxed text-balance">
            Three distinct avenues to mastery, each designed to accommodate the exacting standards of our clientele.
          </p>
        </div>

        {/* Minimalist Cards */}
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12 mb-32">
          {formats.map((format, index) => {
            const IconComponent = format.icon;
            return (
              <div
                key={index}
                className="group relative animate-fade-in flex flex-col h-full"
                style={{ animationDelay: `${index * 0.15}s` }}
              >
                <div className="relative border border-white/10 bg-[#080808] p-10 lg:p-12 hover:border-[#c5b358]/50 transition-colors duration-700 h-full flex flex-col">

                  {/* Badge */}
                  <div className="absolute top-0 right-8 -translate-y-1/2">
                    <span className="bg-[#030303] border border-[#c5b358]/30 text-[#c5b358] text-[0.65rem] tracking-[0.2em] uppercase px-4 py-2">
                      {format.badge}
                    </span>
                  </div>

                  {/* Icon */}
                  <div className="mb-10 text-[#F5F5F0]/20 group-hover:text-[#c5b358] transition-colors duration-700">
                    <IconComponent className="text-4xl" />
                  </div>

                  {/* Content */}
                  <h3 className="font-display text-2xl font-medium text-[#F5F5F0] mb-2 tracking-wide">
                    {format.title}
                  </h3>
                  <p className="text-xs text-[#c5b358] uppercase tracking-[0.15em] mb-10">
                    {format.subtitle}
                  </p>

                  <div className="w-12 h-[1px] bg-white/10 mb-10"></div>

                  {/* Features */}
                  <ul className="space-y-6 flex-grow mb-12">
                    {format.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-4">
                        <span className="text-[#c5b358] mt-1 text-xs">◆</span>
                        <span className="text-[#9ca3af] font-light text-sm leading-relaxed">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>

                  {/* CTA Button */}
                  <button className="w-full py-4 border border-white/10 text-xs tracking-[0.2em] uppercase text-[#F5F5F0] hover:bg-[#F5F5F0] hover:text-[#030303] transition-colors duration-500 mt-auto">
                    {format.cta}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {/* Master Consultation */}
        <div className="border border-[#c5b358]/30 p-12 lg:p-20 relative overflow-hidden group animate-reveal" style={{ animationDelay: '0.5s' }}>
          <div className="absolute inset-0 bg-[#c5b358]/5 transform scale-x-0 group-hover:scale-x-100 transition-transform duration-1000 origin-left"></div>

          <div className="grid md:grid-cols-2 gap-16 items-center relative z-10">
            <div>
              <span className="block text-micro text-[#c5b358] tracking-[0.3em] uppercase mb-4">
                Bespoke Arrangements
              </span>
              <h3 className="font-display text-3xl sm:text-4xl font-medium text-[#F5F5F0] mb-8 leading-tight">
                Architect Your <i className="text-[#c5b358]">Legacy</i>.
              </h3>
              <p className="text-[#9ca3af] font-light text-lg mb-8 leading-relaxed">
                For those requiring absolute discretion and customized pedagogy. Our senior directors will personally construct a developmental trajectory aligned with your global schedule.
              </p>

              <ul className="space-y-4 text-sm font-light text-[#d1d5db]">
                <li className="flex items-center gap-4">
                  <span className="w-1.5 h-1.5 bg-[#c5b358] rounded-full"></span>
                  Private acoustic auditing
                </li>
                <li className="flex items-center gap-4">
                  <span className="w-1.5 h-1.5 bg-[#c5b358] rounded-full"></span>
                  Repertoire curation
                </li>
              </ul>
            </div>

            <div className="md:text-right flex flex-col md:items-end">
              <FaGem className="text-4xl text-[#c5b358]/40 mb-8" />
              <p className="text-[#F5F5F0] font-display italic text-xl mb-12">
                &quot;Excellence is not an act, but a habit of profound refinement.&quot;
              </p>
              <a
                href="#contact"
                className="btn-luxury px-10 py-5 border-[#c5b358]/30 hover:border-[#c5b358] flex items-center gap-4 text-xs tracking-[0.2em] uppercase"
              >
                <span className="relative z-10 text-[#c5b358] group-hover:text-[#030303] transition-colors duration-700">
                  Arrange Consultation
                </span>
              </a>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
