import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { Button } from "../ui/button";
import { useState } from "react";

export default function Contact() {
  const [showGmailOption, setShowGmailOption] = useState(false);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  const scaleVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.5 },
    },
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: false, amount: 0.3 }}
          variants={containerVariants}
          className="flex flex-col items-center justify-center max-w-2xl mx-auto"
        >
          {/* Heading */}
          <motion.h2
            variants={itemVariants}
            className="text-5xl md:text-6xl font-bold font-heading text-white mb-6 text-center leading-tight"
          >
            Ready to <span className="bg-gradient-to-r from-cyan-400 to-blue-400 bg-clip-text text-transparent">Hire Me?</span>
          </motion.h2>

          {/* Description */}
          <motion.p
            variants={itemVariants}
            className="text-lg text-white/70 text-center mb-12 leading-relaxed max-w-xl"
          >
            I'm actively looking for opportunities to contribute my skills and creativity to a forward-thinking company. If you're searching for a dedicated developer who values clean code, modern design, and impactful user experiences, I'd love to be part of your team. Hire me to help build reliable, high-quality solutions for your company.
          </motion.p>

          {/* Main Hire Me Button */}
          <motion.div variants={itemVariants} className="w-full max-w-xs">
            <motion.button
              onClick={() => setShowGmailOption(!showGmailOption)}
              data-testid="button-hire-me"
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(6, 182, 212, 0.6)" }}
              whileTap={{ scale: 0.98 }}
              className="w-full relative group"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-xl blur-lg opacity-75 group-hover:opacity-100 transition-opacity duration-300"></div>
              <div className="relative px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500 rounded-xl text-white font-bold text-lg shadow-lg border-0 transition-all duration-300">
                Hire Me
              </div>
            </motion.button>
          </motion.div>

          {/* Gmail Option */}
          {showGmailOption && (
            <motion.div
              variants={scaleVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              className="mt-8 flex flex-col items-center gap-4 w-full max-w-xs"
            >
              <p className="text-white/60 text-sm">Choose your contact method:</p>
              <motion.a
                href="mailto:darsikanagaraja@gmail.com"
                data-testid="button-gmail"
                whileHover={{ scale: 1.05, boxShadow: "0 0 25px rgba(217, 119, 6, 0.5)" }}
                whileTap={{ scale: 0.98 }}
                className="w-full group relative"
              >
                <div className="absolute inset-0 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl blur-lg opacity-0 group-hover:opacity-75 transition-opacity duration-300"></div>
                <div className="relative flex items-center justify-center gap-2 px-8 py-3 bg-white/10 hover:bg-white/15 border border-white/20 hover:border-amber-500/50 rounded-xl text-white font-semibold transition-all duration-300 backdrop-blur-sm">
                  <Mail className="w-5 h-5" />
                  Gmail
                </div>
              </motion.a>

              <motion.button
                onClick={() => setShowGmailOption(false)}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="text-white/50 hover:text-white/80 text-sm transition-colors duration-300"
              >
                Cancel
              </motion.button>
            </motion.div>
          )}

          {/* Contact Info */}
          <motion.div
            variants={itemVariants}
            className="mt-16 pt-12 border-t border-white/10 w-full max-w-xl"
          >
            <div className="grid grid-cols-2 md:grid-cols-3 gap-8 text-center">
              <motion.button
                onClick={() => window.location.href = 'mailto:darsikanagaraja@gmail.com'}
                data-testid="link-email"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white/10 hover:bg-cyan-500/20 border border-white/20 hover:border-cyan-500/50 transition-all duration-300 group cursor-pointer"
                title="Email"
              >
                <Mail className="w-7 h-7 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
              </motion.button>
              <motion.button
                onClick={() => window.location.href = 'tel:+94765448776'}
                data-testid="link-phone"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.95 }}
                type="button"
                className="inline-flex items-center justify-center w-14 h-14 rounded-xl bg-white/10 hover:bg-cyan-500/20 border border-white/20 hover:border-cyan-500/50 transition-all duration-300 group cursor-pointer"
                title="Phone"
              >
                <Phone className="w-7 h-7 text-cyan-400 group-hover:text-cyan-300 transition-colors" />
              </motion.button>
              <div>
                <p className="text-white/50 text-sm mb-2">Location</p>
                <p className="text-white font-medium">Colombo, Sri Lanka</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
