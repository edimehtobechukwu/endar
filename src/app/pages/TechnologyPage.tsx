import React from 'react';
import { motion } from 'motion/react';
import { Navigation } from '../components/endar/Navigation';
import { Footer } from '../components/endar/Footer';
import { Microscope, Dna, Activity, Zap, Layers, Cpu } from 'lucide-react';

export function TechnologyPage() {
  const features = [
    {
      icon: <Dna className="w-8 h-8 text-[#a872ff]" />,
      title: "Single-Molecule Counting",
      description: "Proprietary digital counting technology that eliminates amplification bias and provides absolute quantification."
    },
    {
      icon: <Activity className="w-8 h-8 text-[#a872ff]" />,
      title: "High Sensitivity",
      description: "Detect low-abundance biomarkers with unprecedented sensitivity, enabling earlier disease detection."
    },
    {
      icon: <Layers className="w-8 h-8 text-[#a872ff]" />,
      title: "Multi-Omics",
      description: "Simultaneous analysis of DNA, RNA, and proteins from a single sample input."
    },
    {
      icon: <Zap className="w-8 h-8 text-[#a872ff]" />,
      title: "Rapid Turnaround",
      description: "Streamlined workflow delivers actionable results in hours, not days."
    }
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="w-full bg-[#1a1a1a] min-h-screen flex flex-col"
    >
      <div className="relative bg-[#2d2d2d] pb-24">
        <Navigation />
        
        {/* Hero Header */}
        <div className="relative pt-40 pb-20 px-8 max-w-7xl mx-auto z-10">
            <motion.div 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
                <div className="text-[#a872ff] font-['Oswald'] font-bold text-sm tracking-widest uppercase mb-4">
                  / Our Platform
                </div>
                <h1 className="text-white font-['Oswald'] font-light text-6xl md:text-8xl leading-tight mb-8">
                  Technology
                </h1>
                <p className="text-gray-400 font-['Oswald'] font-light text-xl max-w-2xl leading-relaxed">
                  EndarPlex is a breakthrough in molecular diagnostics, offering a single-molecule counting platform designed to simplify complex, high-analyte molecular testing.
                </p>
            </motion.div>
        </div>

        {/* Abstract Background Element */}
        <div className="absolute top-0 right-0 w-2/3 h-full overflow-hidden opacity-20 pointer-events-none">
            <img 
              src="https://images.unsplash.com/photo-1764350126614-2e529016729c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhYnN0cmFjdCUyMHNjaWVuY2UlMjBibHVlJTIwcHVycGxlJTIwbmV0d29yayUyMGNvbm5lY3Rpb258ZW58MXx8fHwxNzcwNzM3NzI0fDA&ixlib=rb-4.1.0&q=80&w=1080"
              className="w-full h-full object-cover mix-blend-screen"
              alt="Abstract Science"
            />
            <div className="absolute inset-0 bg-gradient-to-l from-transparent to-[#2d2d2d]" />
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 bg-[#1a1a1a]">
        
        {/* Features Grid */}
        <div className="max-w-7xl mx-auto px-8 py-24">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                {features.map((feature, index) => (
                    <motion.div 
                      key={index}
                      initial={{ y: 20, opacity: 0 }}
                      whileInView={{ y: 0, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="flex flex-col gap-4 border-t border-white/10 pt-8"
                    >
                        <div className="mb-2">{feature.icon}</div>
                        <h3 className="text-white font-['Oswald'] text-2xl uppercase tracking-wide">{feature.title}</h3>
                        <p className="text-gray-400 font-['Oswald'] font-light text-lg leading-relaxed">
                            {feature.description}
                        </p>
                    </motion.div>
                ))}
            </div>
        </div>

        {/* Detailed Section */}
        <div className="bg-[#252525] py-24">
            <div className="max-w-7xl mx-auto px-8 flex flex-col lg:flex-row items-center gap-16">
                <div className="w-full lg:w-1/2">
                    <img 
                        src="https://images.unsplash.com/photo-1759193530966-e64c2cfcb5db?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaW90ZWNoJTIwbGFiJTIwbW9kZXJuJTIwc2NpZW5jZSUyMGRuYSUyMHJlc2VhcmNofGVufDF8fHx8MTc3MDczNzcxNnww&ixlib=rb-4.1.0&q=80&w=1080" 
                        alt="Lab Technology" 
                        className="rounded-3xl shadow-2xl opacity-80"
                    />
                </div>
                <div className="w-full lg:w-1/2 flex flex-col gap-8">
                    <h2 className="text-white font-['Oswald'] font-light text-4xl md:text-5xl">
                        Bioinformatics-free <span className="text-[#a872ff]">Analysis</span>
                    </h2>
                    <p className="text-gray-400 font-['Oswald'] font-light text-lg leading-relaxed">
                        Traditional omics workflows require complex bioinformatics pipelines that slow down results and require specialized expertise. Endar's platform delivers direct digital readouts, eliminating the need for complex computational analysis.
                    </p>
                    <ul className="flex flex-col gap-4">
                        {[
                            "Direct digital counting",
                            "No amplification bias",
                            "Simple workflow integration",
                            "Cloud-ready data output"
                        ].map((item, i) => (
                            <li key={i} className="flex items-center gap-3 text-white font-['Oswald'] tracking-wide">
                                <div className="w-1.5 h-1.5 bg-[#a872ff] rounded-full" />
                                {item}
                            </li>
                        ))}
                    </ul>
                </div>
            </div>
        </div>

      </div>
      <Footer />
    </motion.div>
  );
}
