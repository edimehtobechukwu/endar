import React from 'react';
import imgImageScientistFocus from "figma:asset/fd43368c3ecc753f3acde4accb912b90810cc32d.png";

export function CompanySection() {
  return (
    <div id="company" className="bg-[#2d2d2d] pb-24 px-8 w-full">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-3xl overflow-hidden flex flex-col lg:flex-row min-h-[500px]">
          
          {/* Content (Left) */}
          <div className="w-full lg:w-1/2 p-12 lg:p-16 flex flex-col justify-center gap-6">
             <div className="text-[#99a1af] font-['Oswald'] font-bold text-xs tracking-widest uppercase">
               / Company
             </div>
             <h2 className="text-[#1a1a1a] font-['Oswald'] font-light text-[40px] md:text-[48px] leading-tight max-w-md">
               Building clinical tools that matter
             </h2>
             <p className="text-[#4a5565] font-['Oswald'] font-normal text-sm leading-relaxed max-w-sm">
               We are genomic scientists, engineers, and veteran lab professionals dedicated to democratizing complex molecular diagnostics and data everywhere.
             </p>
             <button className="mt-4 bg-[#a872ff] rounded-full px-8 py-3 w-fit text-white font-['Oswald'] font-bold text-[10px] tracking-widest uppercase hover:bg-[#9660f0] transition-colors">
                 Learn More
             </button>
          </div>

          {/* Image (Right) */}
          <div className="w-full lg:w-1/2 h-[300px] lg:h-auto relative">
             <img src={imgImageScientistFocus} alt="Scientist Focus" className="absolute inset-0 w-full h-full object-cover" />
          </div>

        </div>
      </div>
    </div>
  );
}
