import React from 'react';
import imgImageLabEquipment from "figma:asset/2e409f1234805eb507405fca2cf78988afe4fdfc.png";

export function TechnologySection() {
  return (
    <div id="technology" className="bg-[#2d2d2d] py-24 px-8 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col gap-20">
        
        {/* Header */}
        <div className="flex flex-col gap-4">
           <div className="text-[#99a1af] font-['Oswald'] font-bold text-xs tracking-widest uppercase opacity-60">
             / Technology
           </div>
           <div className="relative h-[75px] md:h-[90px]">
             <h2 className="text-white font-['Oswald'] font-light text-[40px] md:text-[60px] leading-tight">
               Clinical omics, <span className="opacity-40">simplified</span>
             </h2>
           </div>
        </div>

        {/* Content Row */}
        <div className="flex flex-col lg:flex-row gap-16 lg:gap-24 items-center lg:items-start">
            
            {/* Image (Left) */}
            <div className="relative w-full lg:w-1/2 max-w-[608px] aspect-square">
               {/* Decorative border behind */}
               <div className="absolute top-[-40px] left-[-40px] w-full h-full border border-white/10 rounded-3xl" />
               <div className="relative w-full h-full rounded-3xl overflow-hidden shadow-2xl">
                 <img src={imgImageLabEquipment} alt="Lab Equipment" className="w-full h-full object-cover" />
               </div>
            </div>

            {/* Text Content (Right) */}
            <div className="w-full lg:w-1/2 flex flex-col justify-center gap-8 py-8">
               <h3 className="text-white font-['Oswald'] font-light text-2xl md:text-[24px] leading-relaxed">
                 EndarPlex is our single-molecule counting platform designed to simplify complex, high-analyte molecular testing in a lab-friendly format.
               </h3>
               <p className="text-[#99a1af] font-['Oswald'] font-normal text-sm leading-relaxed max-w-md">
                 Our proprietary technologies deliver high-performance pan-omic (genomic, epigenomic, transcriptomic, and proteomic) detection with no PCR bias and a bioinformatics-free analysis.
               </p>
               
               <button className="bg-[#a872ff] rounded-full px-8 py-3 w-fit text-white font-['Oswald'] font-bold text-[10px] tracking-widest uppercase hover:bg-[#9660f0] transition-colors">
                 Learn More
               </button>
            </div>
        </div>

      </div>
    </div>
  );
}
