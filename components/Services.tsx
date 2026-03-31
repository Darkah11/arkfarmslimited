"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Factory, Bird, Droplets, Leaf } from "lucide-react";
import Image from "next/image";

interface SectionProps {
  oilImage: string;
  poultryImage: string;
}

export default function Services({ oilImage, poultryImage }: SectionProps) {
  const services = [
    {
      id: "01",
      title: "Oil Production",
      description: "From seed to bottle, we harvest and produce from scratch, ensuring the purest quality oil for your kitchen.",
      icon: <Droplets className="w-8 h-8" />,
      image: oilImage,
    },
    {
      id: "02",
      title: "Poultry Farming",
      description: "High-quality Chicken & Turkey, fed with organic grains to reach robust health at 12-15 weeks, perfect for consumption.",
      icon: <Bird className="w-8 h-8" />,
      image: poultryImage,
    },
  ];

  return (
    <section id="services" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div className="max-w-2xl">
            <h2 className="text-4xl md:text-5xl font-bold text-primary mb-6">
              Our Expertise in <br />
              <span className="text-accent italic">Agricultural Solutions</span>
            </h2>
            <p className="text-lg text-primary/70">
              At Arkfarms, we don't just farm; we craft quality products from the ground up. 
              Our focus on natural processes ensures healthy, robust output every time.
            </p>
          </div>
          <div className="hidden md:flex gap-4">
            <div className="flex items-center gap-2 px-6 py-3 rounded-full border border-primary/10 bg-secondary/30 text-primary font-medium">
              <Leaf className="w-4 h-4 text-accent" />
              100% Organic
            </div>
            <div className="flex items-center gap-2 px-6 py-3 rounded-full border border-primary/10 bg-secondary/30 text-primary font-medium">
              <Factory className="w-4 h-4 text-accent" />
              Modern Facility
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: index * 0.2 }}
              viewport={{ once: true }}
              className="group relative overflow-hidden rounded-3xl border border-primary/5 shadow-lg hover:shadow-xl transition-all"
            >
              <div className="h-80 relative">
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-black/80 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="p-3 bg-accent/20 rounded-full backdrop-blur-md">
                      {service.icon}
                    </div>
                    <span className="text-white/60 font-mono text-xl">{service.id}</span>
                  </div>
                  <h3 className="text-3xl font-bold">{service.title}</h3>
                </div>
              </div>
              <div className="p-8 bg-white">
                <p className="text-primary/70 leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="flex items-center gap-4 text-primary font-semibold group-hover:text-accent transition-colors">
                  <span>Explore More</span>
                  <div className="w-5 h-5 rounded-full border-2 border-current flex items-center justify-center">
                    <span className="text-xs">→</span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Feature Highlights */}
        <div className="mt-24 grid grid-cols-1 lg:grid-cols-3 gap-12 items-center">
          <div className="lg:col-span-1">
            <h3 className="text-3xl font-bold text-primary mb-6">
              Sustainable Practices for <br /> Stronger Farms
            </h3>
            <ul className="space-y-4">
              {[
                "Strict Feeding Protocols (Organic)",
                "Harvest-to-Bottle Traceability",
                "Robust Bird Health (12-15 Weeks)",
                "Zero Artificial Additives",
              ].map((feature) => (
                <li key={feature} className="flex items-center gap-3 text-primary/80">
                  <CheckCircle2 className="w-5 h-5 text-accent" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-2 grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="bg-primary p-8 rounded-3xl text-white">
              <span className="text-6xl font-bold block mb-4">85%</span>
              <p className="text-white/70 text-sm uppercase font-semibold tracking-widest leading-relaxed">
                Better Quality than competitors
              </p>
            </div>
            <div className="bg-secondary p-8 rounded-3xl border border-primary/10">
              <span className="text-6xl font-bold block mb-4 text-primary">10+</span>
              <p className="text-primary/60 text-sm uppercase font-semibold tracking-widest leading-relaxed">
                Years of Agricultural experience
              </p>
            </div>
            <div className="bg-accent p-8 rounded-3xl text-white">
              <span className="text-6xl font-bold block mb-4">92%</span>
              <p className="text-white/70 text-sm uppercase font-semibold tracking-widest leading-relaxed">
                Harvest confidence levels
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
