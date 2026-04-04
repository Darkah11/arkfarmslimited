"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  {
    id: "01",
    name: "Mummy Kamara",
    text: "I purchase red oil and livestock(chicken) and I can say customer service and product is 100%",
  },
  {
    id: "02",
    name: "Mrs. Chidera",
    text: "Since I started purchasing from Arkfarm there's been no regret. I'm highly impressed.",
  },
  {
    id: "03",
    name: "Blessing Joseph",
    text: "Finally, I found a supplier of pure, unadulterated palm oil! The oil I get from Arkfarms is thick, clean, and possesses that authentic traditional aroma that brings my soups to life. It does not foam or bleach like other brands, making it perfect for both cooking and long-term storage. ",
  },
  {
    id: "04",
    name: "Samuel Ayodele",
    text: "I have been sourcing chickens for my restaurant from Arkfarms for over a year, and the quality is unmatched. The birds are consistently healthy, well-fed, and plump, which my customers love.",
  },
  {
    id: "05",
    name: "Joy Nnachi",
    text: "Managing a wholesale business requires partners who are organized and consistent. Arkfarms has been outstanding in delivering both our poultry and palm oil orders on time, every time. ",
  },
];

export default function Testimonials() {
  const [currentIndex, setCurrentIndex] = useState(1);
  const [direction, setDirection] = useState(0);

  const next = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prev = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="about-us" className="py-32 bg-background overflow-hidden relative">
      <div className="container mx-auto px-6 relative z-10">
        {/* Header section */}
        <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-3xl lg:text-5xl font-bold uppercase leading-[1.1] tracking-tight">
              What Clients Are <br /> Saying About Us
            </h2>
          </div>
          <div className="flex flex-col gap-8">
            <p className="text-foreground/60 max-w-sm text-lg leading-relaxed">
              Real stories from our customers who have patronised our products and services.
            </p>
            {/* Slider Controls */}
            <div className="flex justify-end gap-3">
              <button
                onClick={prev}
                className="p-4 rounded-full border border-foreground/10 hover:bg-foreground hover:text-background transition-all"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={next}
                className="p-4 rounded-full border border-foreground/10 hover:bg-foreground hover:text-background transition-all"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>
        </div>

        {/* Testimonials Slider */}
        <div className="relative h-[600px] md:h-[500px] flex items-center justify-center">
          <AnimatePresence initial={false}>
            {testimonials.map((item, index) => {
              // Calculate relative position with circular logic
              let diff = index - currentIndex;
              if (diff > 1) diff -= testimonials.length;
              if (diff < -1) diff += testimonials.length;

              const isActive = diff === 0;
              const isPrev = diff === -1;
              const isNext = diff === 1;

              // Hide items that are neither active nor neighboring
              if (!isActive && !isPrev && !isNext) return null;

              return (
                <motion.div
                  key={item.id}
                  initial={false}
                  animate={{
                    x: isActive ? 0 : isPrev ? "-110%" : "110%",
                    scale: isActive ? 1 : 0.8,
                    opacity: isActive ? 1 : 0.3,
                    zIndex: isActive ? 20 : 10,
                  }}
                  transition={{
                    type: "spring",
                    stiffness: 260,
                    damping: 20
                  }}
                  className={`
                    absolute top-1/2 -translate-y-1/2
                    ${isActive ? "w-[95vw] md:w-[850px] bg-white p-6 md:p-8 rounded-[40px] shadow-2xl flex flex-col md:flex-row gap-8" : "hidden lg:flex w-[350px] bg-white/40 backdrop-blur-sm p-8 rounded-[32px] flex-col border border-foreground/5 cursor-pointer"}
                  `}
                  onClick={() => {
                    if (isPrev) prev();
                    if (isNext) next();
                  }}
                >
                  {isActive ? (
                    <>
                      <div className="flex-1 flex flex-col justify-between py-4 min-w-0">
                        <div>
                          <Quote className="w-16 h-16 text-foreground/10 mb-6" />
                          <div className="mb-6">
                            <p className="text-xl font-bold">{item.name}</p>
                          </div>
                          <h3 className="text-xl md:text-3xl font-bold leading-[1.3] tracking-tight text-foreground uppercase">
                            "{item.text}"
                          </h3>
                        </div>
                        <p className="text-right text-4xl font-black text-foreground/5">{item.id}</p>
                      </div>
                    </>
                  ) : (
                    <div className="flex flex-col h-full justify-between">
                      <div>
                        <div className="flex items-center gap-4 mb-8">
                          <div>
                            <p className="font-bold text-lg leading-tight">{item.name}</p>
                          </div>
                        </div>
                        <p className="text-foreground/60 leading-relaxed italic line-clamp-3">
                          "{item.text}"
                        </p>
                      </div>
                      <p className="text-right text-3xl font-black text-foreground/5 mt-8">{item.id}</p>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
