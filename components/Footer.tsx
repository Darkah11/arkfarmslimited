import { motion } from "framer-motion";
import { Globe, Share2, MessageCircle, Mail, Phone } from "lucide-react";

export default function Footer() {
  return (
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
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all text-white/40 group">
                <Globe className="w-5 h-5 group-hover:scale-110" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all text-white/40 group">
                <Share2 className="w-5 h-5 group-hover:scale-110" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-white transition-all text-white/40 group">
                <MessageCircle className="w-5 h-5 group-hover:scale-110" />
              </a>
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-3 gap-12">
            <div className="space-y-6">
              <h5 className="font-bold text-white uppercase text-sm tracking-widest">Solutions</h5>
              <ul className="space-y-4">
                <li><a href="#" className="hover:text-white transition-colors">Oil Production</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Poultry Farming</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Organic Grains</a></li>
                <li><a href="#" className="hover:text-white transition-colors">Farm Systems</a></li>
              </ul>
            </div>
            <div className="space-y-6">
              <h5 className="font-bold text-white uppercase text-sm tracking-widest">Contact</h5>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-accent" />
                  hello@arkfarms.com
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-accent" />
                  +234 800 ARK FARMS
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4 text-sm font-medium">
          <p>&copy; 2026 Arkfarms Limited. All rights reserved.</p>
          <div className="flex gap-8">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
