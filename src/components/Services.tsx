import { FaGuitar, FaMusic, FaDrum } from "react-icons/fa";
import { GiGrandPiano, GiMusicalKeyboard } from "react-icons/gi";

export default function Services() {
  const services = [
    {
      category: "Keyboard Instruments",
      icon: <GiGrandPiano className="text-4xl" />,
      courses: ["Grand Piano", "Synthesizer", "Digital Keyboard"],
      description: "Master the symphonic elegance of keyboard mastery with virtuoso-level training.",
    },
    {
      category: "String Instruments",
      icon: <FaGuitar className="text-4xl" />,
      courses: ["Classical Guitar", "Acoustic Guitar", "Ukulele"],
      description: "Craft your signature sound with elite string instrument expertise.",
    },
    {
      category: "Percussion & Heritage",
      icon: <FaDrum className="text-4xl" />,
      courses: ["Tabla Mastery", "Dholak Excellence", "Harmonium"],
      description: "Immerse in the ancient artistry of classical percussion traditions.",
    },
    {
      category: "Elite Vocals",
      icon: <FaMusic className="text-4xl" />,
      courses: ["Kids Vocal Academy", "Classical Singing", "Performance Art"],
      description: "Develop extraordinary vocal prowess designed for future maestros.",
    },
  ];

  return (
    <section id="services" className="py-40 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden">

      <div className="max-w-7xl mx-auto relative z-10">

        {/* Refined Header */}
        <div className="text-center mb-32 animate-fade-in">
          <span className="block text-micro text-[#c5b358] tracking-[0.3em] uppercase mb-6">
            The Disciplines
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F5F5F0] mb-8 leading-tight">
            Masterclasses of <span className="text-[#c5b358] italic">Distinction</span>
          </h2>
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#c5b358]/50 to-transparent mx-auto mb-10"></div>
          <p className="text-lg lg:text-xl text-[#d1d5db] font-light max-w-3xl mx-auto leading-relaxed text-balance">
            Curated experiences crafted for the discerning musician. Uncompromising standards, unparalleled artistry.
          </p>
        </div>

        {/* Elegant Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <div
              key={index}
              className="group relative border border-white/5 bg-black/40 backdrop-blur-md hover:bg-black/80 transition-all duration-700 overflow-hidden flex flex-col h-full animate-fade-in"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              <div className="p-10 flex flex-col h-full">

                {/* Icon & Category */}
                <div className="mb-10 text-[#c5b358] opacity-60 group-hover:opacity-100 group-hover:-translate-y-2 transition-all duration-500">
                  {service.icon}
                </div>

                <h3 className="text-lg font-display text-[#F5F5F0] mb-4 tracking-wide uppercase group-hover:text-[#c5b358] transition-colors duration-500">
                  {service.category}
                </h3>

                <p className="text-[#9ca3af] font-light leading-relaxed mb-8 text-sm flex-grow">
                  {service.description}
                </p>

                <div className="space-y-4">
                  <div className="h-[1px] w-full bg-white/5"></div>
                  <ul className="space-y-3 pt-4">
                    {service.courses.map((course, idx) => (
                      <li key={idx} className="text-[#d1d5db] font-light text-sm flex items-center group/item">
                        <span className="w-1 h-1 bg-[#c5b358]/50 rounded-full mr-3 group-hover/item:bg-[#c5b358] transition-colors"></span>
                        <span className="group-hover/item:text-[#F5F5F0] transition-colors">{course}</span>
                      </li>
                    ))}
                  </ul>
                </div>

              </div>

              {/* Subtle hover reveal element */}
              <div className="absolute bottom-0 left-0 w-full h-[2px] bg-[#c5b358] scale-x-0 group-hover:scale-x-100 transition-transform duration-700 origin-left"></div>
            </div>
          ))}
        </div>

        {/* Master Consultation */}
        <div className="mt-32 text-center animate-reveal" style={{ animationDelay: '0.8s' }}>
          <div className="max-w-3xl mx-auto p-12 lg:p-16 border border-white/5 bg-[#0a0a0a] backdrop-blur-lg">
            <h3 className="font-display text-2xl sm:text-3xl font-medium text-[#F5F5F0] mb-6">
              A Private Arrangement
            </h3>
            <p className="text-[#9ca3af] font-light text-lg mb-10 text-balance leading-relaxed">
              Seeking a discipline not listed? Our concierge can arrange bespoke instruction with world-class faculty upon request.
            </p>
            <a
              href="#contact"
              className="inline-flex items-center gap-4 text-xs font-semibold tracking-[0.2em] uppercase text-[#c5b358] link-hover pb-1"
            >
              Request Private Consultation
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}
