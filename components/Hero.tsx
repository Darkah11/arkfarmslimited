"use client";

import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Hero({ heroImage }: { heroImage: string }) {
  return (
    <section id="home" className="text-white relative min-h-screen flex items-center pt-16 lg:pt-40 pb-10">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <Image
          src={heroImage}
          alt="Arkfarms Landscape"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-r from-dark-bg/90 via-dark-bg/50 to-transparent" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            {/* <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-semibold tracking-wide uppercase mb-6 backdrop-blur-sm border border-primary/20">
              Welcome to Arkfarms
            </span> */}
            <h1 className="text-3xl lg:text-6xl font-bold mb-6 leading-tight">
              Fresh From Farm, <br />
              <span className="">Delivered With Trust</span>
            </h1>
            <p className=" lg:text-lg text-gray-200 mb-10 max-w-lg leading-relaxed">
              We specialize in premium oil production and high-quality poultry.
              Our commitment starts from the scratch, ensuring excellence in every harvest and every bird.
            </p>

            <div>
              <Link
                href="#contact"
                className=" bg-background w-fit px-8 py-4 text-dark-bg rounded-full font-bold flex items-center justify-center gap-2 hover:bg-accent transition-all shadow-lg hover:shadow-primary/20 group"
              >
                Contact Us
                <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats overlay (replicated from template) */}
      <div className="absolute bottom-10 right-6 z-10 hidden xl:block w-80">
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="glass p-6 rounded-2xl border border-primary/10 shadow-xl"
        >
          <div className="flex -space-x-2 mb-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-white bg-primary/20 flex items-center justify-center overflow-hidden">
                <div className="w-full h-full bg-primary/10" />
              </div>
            ))}
            <div className="w-10 h-10 rounded-full border-2 border-white bg-accent flex items-center justify-center text-xs font-bold text-white">
              +5k
            </div>
          </div>
          <p className="text-sm text-primary/80 leading-relaxed italic">
            "We focus on quality and consistency. Our 12-week birds are second to none."
          </p>
        </motion.div>
      </div>
    </section>
  );
}
