import React from 'react';
import { ArrowRight } from 'lucide-react';
import imgImageBackground from "figma:asset/c605643334866ce915bb0012eb5f07ff8fff744a.png";

export function CareersSection() {
  return (
    <div id="careers" className="relative w-full h-[500px] overflow-hidden bg-gradient-to-b from-[#5b2c88] to-[#2d2d2d]">
      
      {/* Background Image */}
      <div className="absolute inset-0 opacity-30">
        <img src={imgImageBackground} alt="" className="w-full h-full object-cover" />
      </div>

      {/* Blur Blob */}
      <div className="absolute top-[-60px] left-[20%] w-[600px] h-[600px] rounded-full blur-[64px] opacity-60 bg-gradient-to-br from-[#8b4baf]/80 to-transparent pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto h-full px-8 flex flex-col md:flex-row items-center md:items-end justify-center md:justify-between pb-24 gap-12">
        
        <div className="flex flex-col gap-6 max-w-xl text-center md:text-left">
           <div className="text-white/80 font-['Oswald'] font-bold text-xs tracking-widest uppercase">
             / Careers
           </div>
           <h2 className="text-white font-['Oswald'] font-normal text-[50px] md:text-[72px] leading-none">
             Where passion meets purpose
           </h2>
        </div>

        <button className="flex items-center gap-4 group">
           <span className="text-white font-['Oswald'] font-bold text-xs tracking-widest uppercase">View Openings</span>
           <div className="w-8 h-8 rounded-full border border-white flex items-center justify-center group-hover:bg-white group-hover:text-[#5b2c88] transition-colors">
              <ArrowRight size={16} />
           </div>
        </button>

      </div>
    </div>
  );
}
