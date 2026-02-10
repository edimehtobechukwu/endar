import React from 'react';
import { motion } from 'motion/react';
import { Navigation } from '../components/endar/Navigation';
import { Footer } from '../components/endar/Footer';
import { ArrowRight, Heart, Coffee, Sun, Zap } from 'lucide-react';

export function CareersPage() {
  const jobs = [
    { title: "Senior Research Scientist", dept: "R&D", loc: "San Francisco, CA" },
    { title: "Bioinformatics Engineer", dept: "Engineering", loc: "Remote / SF" },
    { title: "Clinical Lab Director", dept: "Clinical", loc: "San Francisco, CA" },
    { title: "Product Manager", dept: "Product", loc: "San Francisco, CA" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="w-full bg-white min-h-screen flex flex-col"
    >
       <div className="relative bg-[#5b2c88] h-[60vh] min-h-[500px] overflow-hidden">
        <Navigation />
        
        {/* Hero Background */}
        <div className="absolute inset-0">
             <img 
                src="https://images.unsplash.com/photo-1759193530966-e64c2cfcb5db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaW90ZWNoJTIwbGFiJTIwbW9kZXJuJTIwc2NpZW5jZSUyMGRuYSUyMHJlc2VhcmNofGVufDF8fHx8MTc3MDczNzcxNnww&ixlib=rb-4.1.0&q=80&w=1080"
                className="w-full h-full object-cover opacity-20 mix-blend-overlay"
                alt="Lab Background"
             />
             <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[#5b2c88]/90" />
        </div>

        <div className="relative z-10 h-full flex flex-col justify-center max-w-7xl mx-auto px-8">
            <motion.div
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
            >
                <h1 className="text-white font-['Oswald'] font-normal text-6xl md:text-8xl leading-none mb-6">
                    Where passion<br/>meets purpose
                </h1>
                <p className="text-white/90 font-['Oswald'] font-light text-xl max-w-xl">
                    Join a team of visionaries dedicated to transforming the future of molecular diagnostics.
                </p>
            </motion.div>
        </div>
       </div>

      <div className="flex-1">
        
        {/* Benefits Grid */}
        <div className="bg-gray-50 py-24 border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { icon: <Heart/>, title: "Health & Wellness", desc: "Comprehensive medical, dental, and vision coverage." },
                        { icon: <Zap/>, title: "Impact", desc: "Work on technology that saves lives." },
                        { icon: <Sun/>, title: "Time Off", desc: "Flexible PTO and generous holiday schedule." },
                        { icon: <Coffee/>, title: "Perks", desc: "Commuter benefits, gym stipends, and more." }
                    ].map((benefit, i) => (
                        <div key={i} className="flex flex-col gap-4">
                            <div className="w-12 h-12 rounded-full bg-[#eaddff] text-[#5b2c88] flex items-center justify-center">
                                {benefit.icon}
                            </div>
                            <h3 className="font-['Oswald'] text-xl font-medium">{benefit.title}</h3>
                            <p className="text-gray-500 font-['Oswald'] font-light">{benefit.desc}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>

        {/* Open Positions */}
        <div className="max-w-7xl mx-auto px-8 py-24">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <h3 className="font-['Oswald'] text-4xl">Open Positions</h3>
                <p className="text-gray-500 font-['Oswald'] font-light mt-4 md:mt-0">
                    Don't see your role? <span className="text-[#5b2c88] border-b border-[#5b2c88] cursor-pointer">Contact us</span>
                </p>
            </div>
            
            <div className="flex flex-col">
                {jobs.map((job, i) => (
                    <motion.div 
                        key={i}
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.1 }}
                        className="py-8 border-t border-gray-100 flex flex-col md:flex-row justify-between items-start md:items-center group cursor-pointer hover:bg-gray-50 px-4 -mx-4 transition-all rounded-lg"
                    >
                        <div className="flex flex-col gap-1">
                            <h4 className="font-['Oswald'] text-2xl group-hover:text-[#5b2c88] transition-colors">{job.title}</h4>
                            <div className="flex gap-4 text-sm text-gray-500 font-['Oswald'] tracking-wide uppercase">
                                <span>{job.dept}</span>
                                <span>•</span>
                                <span>{job.loc}</span>
                            </div>
                        </div>
                        <div className="mt-4 md:mt-0 opacity-0 group-hover:opacity-100 transition-all transform translate-x-[-10px] group-hover:translate-x-0">
                            <button className="flex items-center gap-2 bg-[#5b2c88] text-white px-6 py-2 rounded-full font-['Oswald'] font-bold text-xs uppercase tracking-widest">
                                Apply <ArrowRight size={14} />
                            </button>
                        </div>
                    </motion.div>
                ))}
            </div>
        </div>

      </div>
      <Footer />
    </motion.div>
  );
}
