"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

export default function Testimonials() {
  return (
    <section className="py-24 bg-primary text-secondary">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="p-12 bg-white/5 backdrop-blur-sm rounded-3xl border border-white/10"
          >
            <Quote className="w-12 h-12 text-accent mb-8 opacity-40" />
            <h3 className="text-3xl font-medium leading-relaxed italic mb-8">
              "Arkfarms 15-week turkeys were the talk of our holiday meal. Robust, healthy, and incredibly flavorful. You can tell they take feeding seriously."
            </h3>
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-full bg-accent/20 border border-accent/20" />
              <div>
                <p className="font-bold text-white text-lg">Sarah Johnson</p>
                <p className="text-white/60 text-sm">Long-term Client</p>
              </div>
            </div>
          </motion.div>

          <div className="space-y-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
            >
              <h4 className="text-4xl font-bold mb-4">50% Better Yields</h4>
              <p className="text-white/70 leading-relaxed max-w-sm">
                Our seed-to-bottle oil production process results in significantly higher purity levels compared to standard market oil.
              </p>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              viewport={{ once: true }}
              className="pt-8 border-t border-white/10"
            >
              <h4 className="text-lg font-bold uppercase tracking-widest text-accent mb-6">Explore Stories</h4>
              <a
                href="#"
                className="inline-block px-10 py-4 bg-white text-primary rounded-full font-bold hover:bg-white/90 transition-all shadow-lg"
              >
                Read More Reviews
              </a>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
