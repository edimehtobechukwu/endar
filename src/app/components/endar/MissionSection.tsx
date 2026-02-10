import React from 'react';
import imgImageLabTeam from "figma:asset/3767c87a67c890b8c854a633331321e407853206.png";
import imgImageScientistWorking from "figma:asset/c32bf9860538de30a9e999560320a1694440d14e.png";

export function MissionSection() {
  return (
    <div className="bg-white py-24 px-8 w-full">
      <div className="max-w-7xl mx-auto flex flex-col gap-24">
        
        {/* Headline */}
        <div className="max-w-4xl">
           <h2 className="font-['Oswald'] font-light text-4xl md:text-[60px] leading-[1.25]">
             <span className="text-[#1a1a1a]">We are redefining </span>
             <span className="text-[#99a1af]">complex lab workflows </span>
             <span className="text-[#1a1a1a]">to democratize liquid biopsy and clinical omics</span>
           </h2>
        </div>

        {/* Text Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24 pl-0 md:pl-8 border-l border-transparent md:border-l-0">
           <p className="font-['Oswald'] font-normal text-[#4a5565] text-sm leading-relaxed">
             Current high-dimensionality platforms, like whole genome sequencing, are best suited for discovery applications but rely on massive input requirements, complex workflows, and high operational costs which restrict the democratization of precision medicine.
           </p>
           <p className="font-['Oswald'] font-normal text-[#4a5565] text-sm leading-relaxed">
             EndarPlex™ is our unique technology platform and workflow that redefines complex testing to empower any lab with simplified, rapid, and cost-effective testing across broad clinical genomic applications.
           </p>
        </div>

        {/* Images */}
        <div className="relative h-[600px] md:h-[506px] w-full">
            {/* Image 1: Lab Team (Left) */}
            <div className="relative md:absolute top-0 left-0 w-full md:w-[32%] h-[300px] md:h-full rounded-3xl overflow-hidden mb-4 md:mb-0">
               <img src={imgImageLabTeam} alt="Lab Team" className="w-full h-full object-cover" />
            </div>
            
            {/* Image 2: Scientist Working (Right) */}
            <div className="relative md:absolute top-8 md:top-8 right-0 w-full md:w-[65%] h-[300px] md:h-[474px] rounded-3xl overflow-hidden">
               <img src={imgImageScientistWorking} alt="Scientist Working" className="w-full h-full object-cover" />
            </div>
        </div>

      </div>
    </div>
  );
}
