import { FaPlay, FaInstagram, FaTwitter, FaYoutube, FaSpotify } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#030303] pt-32 pb-12 border-t border-white/5 relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-16 lg:gap-8 mb-32">

          {/* Brand Section */}
          <div className="lg:col-span-4 space-y-8">
            <div className="flex items-center gap-4 group">
              <div className="w-10 h-10 border border-[#c5b358]/50 flex items-center justify-center transform group-hover:rotate-90 transition-transform duration-700">
                <FaPlay className="text-[#c5b358] text-sm" />
              </div>
              <span className="font-display text-2xl tracking-widest text-[#F5F5F0]">
                MAESTRO.
              </span>
            </div>
            <p className="text-[#9ca3af] font-light text-sm leading-loose max-w-sm">
              Cultivating uncompromising artistic excellence for the world&apos;s most discerning musical talent.
            </p>
            <div className="flex gap-6 pt-4">
              <a href="#" className="text-[#9ca3af] hover:text-[#c5b358] transition-colors duration-500">
                <FaInstagram className="text-xl" />
              </a>
              <a href="#" className="text-[#9ca3af] hover:text-[#c5b358] transition-colors duration-500">
                <FaTwitter className="text-xl" />
              </a>
              <a href="#" className="text-[#9ca3af] hover:text-[#c5b358] transition-colors duration-500">
                <FaYoutube className="text-xl" />
              </a>
              <a href="#" className="text-[#9ca3af] hover:text-[#c5b358] transition-colors duration-500">
                <FaSpotify className="text-xl" />
              </a>
            </div>
          </div>

          {/* Disciplines */}
          <div className="lg:col-span-2 lg:col-start-6">
            <h4 className="text-xs text-[#F5F5F0] tracking-[0.2em] uppercase mb-8">Disciplines</h4>
            <ul className="space-y-4">
              {['Piano & Keys', 'Strings', 'Percussion', 'Vocals', 'Composition'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm font-light text-[#9ca3af] hover:text-[#c5b358] transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Pathways */}
          <div className="lg:col-span-2">
            <h4 className="text-xs text-[#F5F5F0] tracking-[0.2em] uppercase mb-8">Pathways</h4>
            <ul className="space-y-4">
              {['Elite Academy', 'Concierge Select', 'Foundation', 'Masterclasses', 'Alumni Society'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm font-light text-[#9ca3af] hover:text-[#c5b358] transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Inquiries */}
          <div className="lg:col-span-2">
            <h4 className="text-xs text-[#F5F5F0] tracking-[0.2em] uppercase mb-8">Inquiries</h4>
            <ul className="space-y-4">
              {['Admissions', 'Faculty', 'Press', 'Careers', 'Private Events'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-sm font-light text-[#9ca3af] hover:text-[#c5b358] transition-colors duration-300">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Newsletter / Private Dispatch */}
        <div className="border-t border-b border-white/5 py-12 mb-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <h4 className="text-lg font-display text-[#F5F5F0] mb-2 tracking-wide">The Dispatch</h4>
            <p className="text-xs text-[#9ca3af] tracking-wider uppercase">Curated insights for the artistic elite.</p>
          </div>
          <div className="w-full md:w-auto relative flex max-w-md">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full bg-transparent border-b border-white/20 pb-2 text-[#F5F5F0] text-sm focus:outline-none focus:border-[#c5b358] transition-colors placeholder-[#9ca3af] px-0"
            />
            <button className="absolute right-0 bottom-2 text-[0.65rem] tracking-[0.2em] uppercase text-[#c5b358] hover:text-[#F5F5F0] transition-colors">
              Subscribe
            </button>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-xs text-[#9ca3af] font-light">
            &copy; {new Date().getFullYear()} Maestro Conservatory. All rights reserved.
          </p>

          <div className="flex gap-8 text-xs font-light text-[#9ca3af]">
            <a href="#" className="hover:text-[#F5F5F0] transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-[#F5F5F0] transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-[#F5F5F0] transition-colors">Accessibility</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
