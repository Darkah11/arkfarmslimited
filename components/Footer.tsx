import { motion } from "framer-motion";
import { Globe, Share2, MessageCircle, Mail, Phone } from "lucide-react";
import Image from "next/image";
import poultryBg from "@/public/assets/poultry-bg.jpg";

export default function Footer() {
  return (
    <>
      <div className="relative h-fit py-20 px-5">
        <Image src={poultryBg} alt="Footer" className="object-cover" fill />
        <div className="absolute inset-0 bg-black/20" />
        <div className="px-3 py-12 bg-black/50 md:ml-auto text-white relative rounded-lg max-w-[350px]">
          <h2 className=" text-3xl pb-3 font-semibold">FROM SCRATCH TO GOOD QUALITY</h2>
          <p className=" text-sm">We believe in sustainable agriculture and strive to provide our customers with the best possible products.</p>
        </div>
      </div>
      <footer id="contact" className="py-20 bg-primary text-secondary/60">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-20">
            <div className="max-w-xs">
              <a href="#home" className="text-3xl font-bold text-white mb-6 block">
                Ark<span className="text-accent">farms</span>
              </a>
              <p className="text-white/40 mb-6 leading-relaxed">
                Sustainable agriculture for a healthier world. Specialists in Oil and Poultry production.
              </p>
            </div>

            <div>
              <div className="space-y-6">
                <h5 className="font-bold text-white uppercase text-sm tracking-widest">Contact</h5>
                <ul className="space-y-4">
                  <li className="flex items-center gap-3">
                    <Mail className="w-4 h-4 text-accent" />

                    <a
                      href={`mailto:${'arkfarms325@gmail.com'}`}
                      className=" hover:underline"
                    >
                      arkfarms325@gmail.com
                    </a>
                  </li>
                  <li className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-accent" />
                    <div className=" flex flex-col">
                      <a href="tel:+2348135596960">
                        +234 813 5596 960
                      </a>
                      <a href="tel:+2347068981240">
                        +234 706 8981 240
                      </a>
                    </div>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className=" text-center pt-8 border-t border-white/5 text-sm font-medium">
            <p>&copy; 2026 Arkfarms Limited. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </>
  );
}
