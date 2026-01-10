// client/src/components/sections/Contact.tsx
import React from "react";
import { Mail, Phone } from "lucide-react";

export default function Contact() {
  const email = "darsikanagaraja@gmail.com";
  const phone = "+94765448776";

  // Opens Gmail compose in browser
  const openEmailInBrowser = () => {
    const subject = encodeURIComponent("Hiring Inquiry");
    const body = encodeURIComponent(
      "Hi Darsika,\n\nI hope you're doing well. I would like to discuss potential collaboration or opportunities with you.\n\nBest regards,\n"
    );
    const gmailLink = `https://mail.google.com/mail/?view=cm&fs=1&to=${email}&su=${subject}&body=${body}`;
    window.open(gmailLink, "_blank");
  };

  return (
    <section id="contact" className="py-24 relative overflow-visible bg-transparent">
      <div className="w-full px-6 lg:px-16">
        <div className="mx-auto max-w-4xl text-center">
          {/* Heading */}
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Interested in working together?{" "}
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-400">
              Let&apos;s Connect
            </span>
          </h2>

          {/* Subheading / professional body */}
          <p className="text-white/70 mb-8 text-lg md:text-xl leading-relaxed">
            I&apos;m always excited to collaborate on challenging projects and
            build innovative web and mobile applications. Whether you have an
            idea, a project, or just want to chat about technology, feel free to
            reach out — I&apos;m just an email away.
          </p>

          {/* Hire Me button */}
          <div className="mb-12">
            <button
              onClick={openEmailInBrowser}
              className="relative z-50 inline-block px-10 py-4 bg-gradient-to-r from-cyan-400 to-blue-500 rounded-2xl text-white font-semibold text-lg shadow-2xl hover:scale-105 transition-transform"
            >
              Send Me a Message
            </button>
          </div>

          {/* Contact Icons */}
          <div className="flex justify-center items-center gap-12">
            {/* Email */}
            <a
              onClick={openEmailInBrowser}
              className="flex flex-col items-center cursor-pointer"
            >
              <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center">
                <Mail className="w-7 h-7 text-cyan-300" />
              </div>
              <span className="text-white/60 text-sm mt-2">Email</span>
            </a>

            {/* Location */}
            <div className="flex flex-col items-center">
              <div className="text-white/60 text-sm mb-1">Location</div>
              <div className="text-white font-medium">Colombo, Sri Lanka</div>
            </div>

            {/* Phone */}
            <a href={`tel:${phone}`} className="flex flex-col items-center">
              <div className="w-16 h-16 rounded-xl bg-white/10 flex items-center justify-center">
                <Phone className="w-7 h-7 text-cyan-300" />
              </div>
              <span className="text-white/60 text-sm mt-2">Call</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
