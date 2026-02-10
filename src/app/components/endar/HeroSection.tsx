import React from 'react';
import { ArrowDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Navigation } from './Navigation';

export function HeroSection() {
  return (
    <div className="relative w-full h-screen min-h-[800px] overflow-hidden bg-[#4a2066]">
      {/* Background Video/Image & Overlay */}
      <div className="absolute inset-0 z-0 bg-[#4a2066]">
        <motion.img 
          initial={{ scale: 1 }}
          animate={{ scale: 1.1 }}
          transition={{ 
            duration: 20, 
            repeat: Infinity, 
            repeatType: "reverse", 
            ease: "linear" 
          }}
          src="https://images.unsplash.com/photo-1614935151651-0bea6508db6b?q=80&w=2525&auto=format&fit=crop"
          alt="Molecular background"
          className="absolute inset-0 w-full h-full object-cover opacity-60"
        />
        {/* Gradient Overlay Matching Design */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#5b2c88]/90 via-[#8b4baf]/60 to-[#ff8c69]/40 mix-blend-multiply" />
      </div>

      <Navigation />

      {/* Hero Content */}
      <div className="relative z-10 h-full flex flex-col justify-center max-w-7xl mx-auto px-8 pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="flex flex-col gap-4"
        >
          <div className="text-white/80 font-['Oswald'] font-bold text-xs tracking-widest uppercase">
            / Endar Molecular
          </div>
          <h1 className="text-white font-['Oswald'] font-normal text-6xl md:text-8xl lg:text-[96px] leading-[1.1] tracking-tight">
            Clinical omics,
            <br />
            simplified
          </h1>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
          className="absolute bottom-32 right-8 md:right-auto md:left-[calc(50%+100px)] lg:left-[calc(60%)] max-w-sm md:max-w-md"
        >
           <p className="text-white font-['Oswald'] font-light text-sm md:text-base leading-relaxed opacity-90">
            Our technology innovations and platform deliver simplified and cost-effective workflows to enable liquid biopsy and high-dimensional assays for any lab.
          </p>
        </motion.div>
        
        {/* Learn More Link (Bottom Left) */}
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-12 left-8"
        >
          <Link to="/technology" className="flex items-center gap-2 opacity-70 hover:opacity-100 transition-opacity cursor-pointer text-white">
              <motion.div
                animate={{ y: [0, 5, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
              >
                <ArrowDown size={16} />
              </motion.div>
              <span className="font-['Oswald'] font-bold text-[10px] tracking-widest uppercase">Learn More</span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
