import React from 'react';
import { motion } from 'motion/react';
import { Navigation } from '../components/endar/Navigation';
import { Footer } from '../components/endar/Footer';
import { Users, Globe, Target, Award } from 'lucide-react';

export function CompanyPage() {
  return (
    <motion.div 
      initial={{ opacity: 0 }} 
      animate={{ opacity: 1 }} 
      exit={{ opacity: 0 }}
      className="w-full bg-white min-h-screen flex flex-col"
    >
      {/* Hero Section */}
      <div className="relative bg-[#4a2066] pb-32 overflow-hidden">
        <Navigation />
        <div className="pt-40 px-8 max-w-7xl mx-auto relative z-10">
             <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.8 }}
             >
                <div className="text-white/60 font-['Oswald'] font-bold text-sm tracking-widest uppercase mb-4">
                  / About Us
                </div>
                <h1 className="text-white font-['Oswald'] font-light text-6xl md:text-8xl mb-8 leading-tight">
                  Building clinical tools<br/>that matter
                </h1>
                <p className="text-white/80 font-['Oswald'] font-light text-xl max-w-2xl leading-relaxed">
                   We are genomic scientists, engineers, and veteran lab professionals dedicated to democratizing complex molecular diagnostics and data everywhere.
                </p>
             </motion.div>
        </div>
        
        {/* Decorative Background */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-[#5b2c88] to-transparent opacity-50" />
      </div>

      {/* Main Content */}
      <div className="flex-1">
        
        {/* Mission Stats Row */}
        <div className="max-w-7xl mx-auto px-8 -mt-16 relative z-20">
            <div className="bg-white rounded-3xl shadow-xl p-12 grid grid-cols-1 md:grid-cols-3 gap-12 border border-gray-100">
                <div className="flex flex-col gap-2">
                    <h3 className="text-[#5b2c88] font-['Oswald'] text-5xl font-bold">10+</h3>
                    <p className="text-gray-500 font-['Oswald'] uppercase tracking-widest text-sm">Years of Research</p>
                </div>
                <div className="flex flex-col gap-2">
                    <h3 className="text-[#5b2c88] font-['Oswald'] text-5xl font-bold">50+</h3>
                    <p className="text-gray-500 font-['Oswald'] uppercase tracking-widest text-sm">Patents Filed</p>
                </div>
                <div className="flex flex-col gap-2">
                    <h3 className="text-[#5b2c88] font-['Oswald'] text-5xl font-bold">Glo</h3>
                    <p className="text-gray-500 font-['Oswald'] uppercase tracking-widest text-sm">Global Presence</p>
                </div>
            </div>
        </div>

        {/* Story Section */}
        <div className="max-w-7xl mx-auto px-8 py-24 flex flex-col lg:flex-row gap-16 items-center">
            <div className="w-full lg:w-1/2">
                <h2 className="text-[#1a1a1a] font-['Oswald'] font-light text-4xl mb-6">Our Mission</h2>
                <div className="flex flex-col gap-6 text-gray-600 font-['Oswald'] font-light text-lg leading-relaxed">
                    <p>
                        At Endar Molecular, we believe that access to high-quality molecular diagnostics should not be limited by complexity or cost. Our journey began with a simple question: How can we make advanced omics accessible to every lab?
                    </p>
                    <p>
                        Today, we are pioneering a new era of "clinical omics" — simplifying the workflow from sample to answer, enabling clinicians to make faster, more informed decisions for their patients.
                    </p>
                </div>
            </div>
            <div className="w-full lg:w-1/2">
                 <img 
                    src="https://images.unsplash.com/photo-1748346918817-0b1b6b2f9bab?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiaW90ZWNoJTIwdGVhbSUyMHdvcmtpbmclMjB0b2dldGhlciUyMG1vZGVybiUyMG9mZmljZXxlbnwxfHx8fDE3NzA3Mzc3MjB8MA&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Team Working"
                    className="rounded-3xl shadow-lg w-full h-[400px] object-cover"
                 />
            </div>
        </div>

        {/* Values */}
        <div className="bg-gray-50 py-24">
            <div className="max-w-7xl mx-auto px-8">
                <div className="text-center mb-16">
                    <h2 className="text-[#1a1a1a] font-['Oswald'] font-light text-4xl">Our Values</h2>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {[
                        { icon: <Target className="w-8 h-8"/>, title: "Precision", text: "Uncompromising accuracy in everything we do." },
                        { icon: <Globe className="w-8 h-8"/>, title: "Access", text: "Democratizing advanced diagnostics for all." },
                        { icon: <Users className="w-8 h-8"/>, title: "Collaboration", text: "Working together to solve hard problems." },
                        { icon: <Award className="w-8 h-8"/>, title: "Excellence", text: "Setting new standards in clinical omics." },
                    ].map((value, i) => (
                        <div key={i} className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-md transition-shadow border border-gray-100">
                            <div className="text-[#5b2c88] mb-4">{value.icon}</div>
                            <h3 className="font-['Oswald'] text-xl mb-2">{value.title}</h3>
                            <p className="text-gray-500 font-['Oswald'] font-light">{value.text}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>

      </div>
      <Footer />
    </motion.div>
  );
}
