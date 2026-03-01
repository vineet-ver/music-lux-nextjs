"use client";

import { useState } from "react";
import { FaPhone, FaEnvelope, FaMapMarkerAlt, FaGem } from "react-icons/fa";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    course: "",
    message: "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Your inquiry has been received. Our directors will be in contact shortly.");
    setFormData({
      name: "",
      email: "",
      phone: "",
      course: "",
      message: "",
    });
  };

  return (
    <section id="contact" className="py-40 px-4 sm:px-6 lg:px-8 bg-transparent relative overflow-hidden">

      <div className="max-w-7xl mx-auto relative z-10">

        <div className="text-center mb-32 animate-fade-in">
          <span className="block text-micro text-[#c5b358] tracking-[0.3em] uppercase mb-6">
            The Concierge
          </span>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium text-[#F5F5F0] mb-8 leading-tight">
            Initiate <i className="text-[#c5b358]">Contact</i>
          </h2>
          <div className="w-[1px] h-16 bg-gradient-to-b from-[#c5b358]/50 to-transparent mx-auto mb-10"></div>
          <p className="text-lg lg:text-xl text-[#d1d5db] font-light max-w-2xl mx-auto leading-relaxed text-balance">
            Admissions are strictly limited. Submit your credentials for consideration by our Board of Directors.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-16 lg:gap-24">

          {/* Contact Information - Left Column */}
          <div className="lg:col-span-5 space-y-16 animate-slide-left pt-4">

            <div>
              <h3 className="font-display text-2xl text-[#F5F5F0] mb-10 tracking-wide">
                Direct Inquiry
              </h3>

              <div className="space-y-10">
                <div className="flex items-start gap-6 group">
                  <div className="mt-1 text-[#c5b358]/60 group-hover:text-[#c5b358] transition-colors duration-500">
                    <FaPhone className="text-xl" />
                  </div>
                  <div>
                    <h4 className="text-xs text-[#9ca3af] tracking-[0.2em] uppercase mb-2">Private Line</h4>
                    <p className="text-[#F5F5F0] font-light tracking-wider">+1 (800) MAESTRO</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="mt-1 text-[#c5b358]/60 group-hover:text-[#c5b358] transition-colors duration-500">
                    <FaEnvelope className="text-xl" />
                  </div>
                  <div>
                    <h4 className="text-xs text-[#9ca3af] tracking-[0.2em] uppercase mb-2">Electronic Correspondence</h4>
                    <p className="text-[#F5F5F0] font-light tracking-wider">admissions@theacademy.com</p>
                  </div>
                </div>

                <div className="flex items-start gap-6 group">
                  <div className="mt-1 text-[#c5b358]/60 group-hover:text-[#c5b358] transition-colors duration-500">
                    <FaMapMarkerAlt className="text-xl" />
                  </div>
                  <div>
                    <h4 className="text-xs text-[#9ca3af] tracking-[0.2em] uppercase mb-2">The Conservatory</h4>
                    <p className="text-[#F5F5F0] font-light text-sm leading-loose">
                      One Symphony Plaza<br />
                      Penthouse Level<br />
                      New York, NY 10019
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-10 border-t border-white/10">
              <h3 className="text-xs text-[#c5b358] tracking-[0.2em] uppercase mb-6">Operating Hours</h3>
              <div className="space-y-4 text-sm font-light">
                <div className="flex justify-between items-center text-[#d1d5db]">
                  <span>Mon - Fri</span>
                  <span className="text-[#F5F5F0]">10:00 - 18:00</span>
                </div>
                <div className="flex justify-between items-center text-[#d1d5db]">
                  <span>Saturday</span>
                  <span className="text-[#F5F5F0]">By Appointment</span>
                </div>
                <div className="flex justify-between items-center text-[#9ca3af]">
                  <span>Sunday</span>
                  <span>Closed</span>
                </div>
              </div>
            </div>

          </div>

          {/* Contact Form - Right Column */}
          <div className="lg:col-span-7 animate-slide-right">
            <div className="bg-[#050505] border border-white/5 p-10 sm:p-16">
              <h3 className="font-display text-2xl text-[#F5F5F0] mb-12 tracking-wide">
                Formal Application
              </h3>

              <form onSubmit={handleSubmit} className="space-y-12">
                <div className="grid sm:grid-cols-2 gap-12">
                  <div className="relative">
                    <input
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      className="input-elegant w-full text-sm"
                      placeholder="Full Name / Title"
                    />
                  </div>

                  <div className="relative">
                    <input
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      className="input-elegant w-full text-sm"
                      placeholder="Primary Email"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-12">
                  <div className="relative">
                    <input
                      type="tel"
                      id="phone"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className="input-elegant w-full text-sm"
                      placeholder="Contact Number"
                    />
                  </div>

                  <div className="relative">
                    <select
                      id="course"
                      name="course"
                      value={formData.course}
                      onChange={handleChange}
                      className="input-elegant w-full text-sm appearance-none bg-transparent cursor-pointer"
                    >
                      <option value="" className="bg-[#0a0a0a] text-gray-500">Select Discipline</option>
                      <option value="piano" className="bg-[#0a0a0a]">Grand Piano & Keys</option>
                      <option value="strings" className="bg-[#0a0a0a]">Classical Strings</option>
                      <option value="percussion" className="bg-[#0a0a0a]">Heritage Percussion</option>
                      <option value="vocals" className="bg-[#0a0a0a]">Operatic & Classical Voice</option>
                      <option value="bespoke" className="bg-[#0a0a0a]">Bespoke Arrangement</option>
                    </select>
                    {/* Custom dropdown arrow */}
                    <div className="absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none text-[#c5b358]">
                      ▼
                    </div>
                  </div>
                </div>

                <div className="relative pt-4">
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleChange}
                    className="input-elegant w-full text-sm resize-none"
                    placeholder="Briefly describe your musical background and intentions..."
                  ></textarea>
                </div>

                <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-8">
                  <p className="text-[0.65rem] text-[#9ca3af] tracking-wider uppercase max-w-xs leading-loose">
                    All submissions are handled with the utmost discretion and strict confidentiality.
                  </p>

                  <button
                    type="submit"
                    className="group btn-luxury px-10 py-4 border-[#c5b358]/30 hover:border-[#c5b358] flex items-center gap-3 text-xs tracking-[0.2em] uppercase shrink-0"
                  >
                    <span className="relative z-10 text-[#c5b358] group-hover:text-[#030303] transition-colors duration-700">
                      Submit Credentials
                    </span>
                  </button>
                </div>
              </form>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
