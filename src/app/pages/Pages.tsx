import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Check, Users, Zap, Microscope, Globe, BarChart3, Heart, Coffee, Clock } from 'lucide-react';
import { Navigation } from '../components/endar/Navigation';
import { HeroSection } from '../components/endar/HeroSection';
import { MissionSection } from '../components/endar/MissionSection';
import { TechnologySection } from '../components/endar/TechnologySection';
import { CompanySection } from '../components/endar/CompanySection';
import { CareersSection } from '../components/endar/CareersSection';
import { Footer } from '../components/endar/Footer';

// --- Shared Layout Component ---
const PageLayout = ({ children, className = "" }: { children: React.ReactNode; className?: string }) => (
  <motion.div 
    initial={{ opacity: 0 }} 
    animate={{ opacity: 1 }} 
    exit={{ opacity: 0 }}
    className={`w-full min-h-screen flex flex-col bg-white ${className}`}
  >
    {children}
  </motion.div>
);

const PageHeader = ({ title, subtitle, bgImage, theme = 'dark' }: { title: string; subtitle?: string; bgImage?: string; theme?: 'dark' | 'light' }) => (
  <div className={`relative w-full ${theme === 'dark' ? 'bg-[#2d2d2d] text-white' : 'bg-white text-[#1a1a1a]'} pt-32 pb-20 overflow-hidden`}>
    <Navigation />
    {bgImage && (
       <div className="absolute inset-0 z-0">
         <img src={bgImage} alt="Background" className="w-full h-full object-cover opacity-20" />
         <div className={`absolute inset-0 ${theme === 'dark' ? 'bg-gradient-to-r from-[#2d2d2d] to-[#2d2d2d]/80' : 'bg-white/80'}`} />
       </div>
    )}
    <div className="relative z-10 max-w-7xl mx-auto px-8">
      <motion.h1 
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.6 }}
        className="font-['Oswald'] font-medium text-6xl md:text-7xl uppercase tracking-tight mb-6"
      >
        {title}
      </motion.h1>
      {subtitle && (
        <motion.p 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-['Oswald'] font-light text-xl md:text-2xl opacity-80 max-w-2xl leading-relaxed"
        >
          {subtitle}
        </motion.p>
      )}
    </div>
  </div>
);

// --- Pages ---

export function Home() {
  return (
    <PageLayout>
      <HeroSection />
      <MissionSection />
      <TechnologySection />
      <CompanySection />
      <CareersSection />
      <Footer />
    </PageLayout>
  );
}

export function Technology() {
  const features = [
    {
      icon: <Microscope size={32} />,
      title: "Single-Molecule Resolution",
      desc: "Our proprietary sensor technology detects protein interactions at the single-molecule level, offering unprecedented sensitivity."
    },
    {
      icon: <Zap size={32} />,
      title: "High-Throughput Analysis",
      desc: "Process thousands of samples per day with our automated workflow, reducing time-to-insight from weeks to hours."
    },
    {
      icon: <BarChart3 size={32} />,
      title: "AI-Driven Insights",
      desc: "Advanced machine learning algorithms interpret complex proteomic data, delivering clear, actionable clinical insights."
    }
  ];

  return (
    <PageLayout className="bg-white">
      <PageHeader 
        title="Our Technology" 
        subtitle="Redefining the boundaries of clinical proteomics with precision, speed, and scalability."
        bgImage="https://images.unsplash.com/photo-1578496480157-697fc14d2e55?q=80&w=1080&auto=format&fit=crop"
      />
      
      {/* Main Content */}
      <div className="flex-1">
        {/* Feature Grid */}
        <section className="py-24 px-8 max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {features.map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="group p-8 border border-gray-100 rounded-2xl hover:border-[#5b2c88]/30 hover:shadow-lg hover:shadow-[#5b2c88]/5 transition-all duration-300 bg-white"
              >
                <div className="mb-6 text-[#5b2c88] p-4 bg-[#5b2c88]/5 rounded-xl w-fit group-hover:bg-[#5b2c88] group-hover:text-white transition-colors duration-300">
                  {feature.icon}
                </div>
                <h3 className="font-['Oswald'] text-2xl mb-4 font-normal text-gray-900">{feature.title}</h3>
                <p className="font-['Oswald'] font-light text-gray-600 leading-relaxed text-lg">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Deep Dive Section */}
        <section className="bg-[#f8f9fa] py-32 overflow-hidden">
          <div className="max-w-7xl mx-auto px-8">
            <div className="flex flex-col lg:flex-row items-center gap-16">
              <div className="lg:w-1/2">
                <img 
                  src="https://images.unsplash.com/photo-1762279389045-110301edeecc?q=80&w=1080&auto=format&fit=crop" 
                  alt="Data Visualization" 
                  className="rounded-3xl shadow-2xl"
                />
              </div>
              <div className="lg:w-1/2 flex flex-col gap-8">
                <h2 className="font-['Oswald'] text-4xl md:text-5xl text-[#2d2d2d] leading-tight">
                  From Sample to Insight in <span className="text-[#5b2c88]">Record Time</span>
                </h2>
                <div className="flex flex-col gap-6">
                  {[
                    "Minimal sample preparation required (10µL plasma)",
                    "Automated library preparation on standard liquid handlers",
                    "Real-time data processing pipeline",
                    "Secure, cloud-based reporting dashboard"
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-8 h-8 rounded-full bg-[#5b2c88] flex items-center justify-center shrink-0">
                        <Check size={16} className="text-white" />
                      </div>
                      <p className="font-['Oswald'] text-xl text-gray-700 font-light">{item}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <Footer />
    </PageLayout>
  );
}

export function Company() {
  const leadership = [
    { name: "Dr. Elena Vosk", role: "CEO & Founder", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop" },
    { name: "James Chen", role: "CTO", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?q=80&w=400&auto=format&fit=crop" },
    { name: "Sarah Miller", role: "VP of Science", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?q=80&w=400&auto=format&fit=crop" },
    { name: "David Hall", role: "Head of Operations", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?q=80&w=400&auto=format&fit=crop" }
  ];

  return (
    <PageLayout className="bg-white">
      <PageHeader 
        title="About Endar" 
        subtitle="We are a team of scientists, engineers, and visionaries dedicated to decoding the molecular mechanisms of disease."
        bgImage="https://images.unsplash.com/photo-1758691736975-9f7f643d178e?q=80&w=1080&auto=format&fit=crop"
        theme="light"
      />
      
      <div className="flex-1">
        {/* Mission Statement */}
        <section className="bg-[#5b2c88] text-white py-32">
          <div className="max-w-4xl mx-auto px-8 text-center">
            <h2 className="font-['Oswald'] text-3xl md:text-5xl leading-tight font-light">
              "Our mission is to democratize access to high-dimensional biological data, enabling precision medicine for everyone, everywhere."
            </h2>
          </div>
        </section>

        {/* Leadership Grid */}
        <section className="py-24 px-8 max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-4">
             <div>
                <h3 className="text-[#5b2c88] font-['Oswald'] font-bold text-sm tracking-widest uppercase mb-2">The Team</h3>
                <h2 className="font-['Oswald'] text-4xl text-[#2d2d2d]">Leadership</h2>
             </div>
             <p className="font-['Oswald'] font-light text-gray-500 max-w-md text-right">
               Guided by decades of experience in genomics, proteomics, and computational biology.
             </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {leadership.map((person, idx) => (
              <div key={idx} className="group">
                <div className="aspect-[3/4] overflow-hidden rounded-xl bg-gray-100 mb-6">
                  <img 
                    src={person.img} 
                    alt={person.name} 
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 grayscale group-hover:grayscale-0" 
                  />
                </div>
                <h4 className="font-['Oswald'] text-2xl text-[#2d2d2d] mb-1">{person.name}</h4>
                <p className="font-['Oswald'] text-[#5b2c88] uppercase tracking-widest text-xs font-bold">{person.role}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Values/Stats */}
        <section className="bg-[#f8f9fa] py-24 border-t border-gray-200">
           <div className="max-w-7xl mx-auto px-8 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
             {[
               { num: "2024", label: "Founded" },
               { num: "45+", label: "Employees" },
               { num: "$50M", label: "Raised" },
               { num: "3", label: "Locations" }
             ].map((stat, i) => (
               <div key={i}>
                 <div className="font-['Oswald'] text-5xl md:text-6xl text-[#2d2d2d] mb-2">{stat.num}</div>
                 <div className="font-['Oswald'] text-gray-500 uppercase tracking-widest text-sm">{stat.label}</div>
               </div>
             ))}
           </div>
        </section>
      </div>
      <Footer />
    </PageLayout>
  );
}

export function Careers() {
  const benefits = [
    { icon: <Heart size={24} />, title: "Comprehensive Health", desc: "Full medical, dental, and vision coverage for you and your family." },
    { icon: <Globe size={24} />, title: "Remote Friendly", desc: "Flexible work arrangements to help you maintain a healthy work-life balance." },
    { icon: <Coffee size={24} />, title: "Office Perks", desc: "Catered lunches, unlimited snacks, and a collaborative workspace." },
    { icon: <Clock size={24} />, title: "Unlimited PTO", desc: "Take the time you need to recharge and come back refreshed." },
  ];

  return (
    <PageLayout className="bg-white">
      <PageHeader 
        title="Careers at Endar" 
        subtitle="Join us in solving the most complex challenges in biology and healthcare."
        bgImage="https://images.unsplash.com/photo-1618053448748-b7251851d014?q=80&w=1080&auto=format&fit=crop"
      />
      
      <div className="flex-1">
        {/* Why Join Us */}
        <section className="max-w-7xl mx-auto px-8 py-24">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div>
               <h2 className="font-['Oswald'] text-4xl mb-6">Build the Future of <span className="text-[#5b2c88]">Medicine</span></h2>
               <p className="font-['Oswald'] text-lg font-light text-gray-600 mb-6 leading-relaxed">
                 At Endar, we believe that the biggest breakthroughs happen when diverse minds come together. We are building a culture of curiosity, collaboration, and relentless innovation.
               </p>
               <p className="font-['Oswald'] text-lg font-light text-gray-600 leading-relaxed">
                 Whether you work in the lab, on code, or in operations, your work here directly contributes to improving human health.
               </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
               {benefits.map((b, i) => (
                 <div key={i} className="bg-gray-50 p-6 rounded-xl border border-gray-100">
                    <div className="text-[#5b2c88] mb-4">{b.icon}</div>
                    <h3 className="font-['Oswald'] font-medium text-lg mb-2">{b.title}</h3>
                    <p className="font-['Oswald'] font-light text-sm text-gray-500">{b.desc}</p>
                 </div>
               ))}
            </div>
          </div>
        </section>

        {/* Job Listings */}
        <section className="bg-[#2d2d2d] text-white py-24">
           <div className="max-w-5xl mx-auto px-8">
              <h2 className="font-['Oswald'] text-3xl mb-12 border-b border-gray-700 pb-6">Open Positions</h2>
              
              <div className="flex flex-col gap-4">
                 {[
                   { title: "Senior Research Scientist, Proteomics", dept: "R&D", loc: "San Francisco, CA" },
                   { title: "Bioinformatics Engineer", dept: "Software", loc: "Remote / Hybrid" },
                   { title: "Laboratory Operations Manager", dept: "Ops", loc: "San Francisco, CA" },
                   { title: "Clinical Research Coordinator", dept: "Clinical", loc: "Boston, MA" },
                   { title: "Frontend Developer", dept: "Software", loc: "Remote" }
                 ].map((job, i) => (
                   <motion.div 
                     key={i}
                     whileHover={{ scale: 1.01, backgroundColor: 'rgba(255,255,255,0.05)' }}
                     className="flex flex-col md:flex-row justify-between items-center p-6 border border-gray-700 rounded-lg cursor-pointer transition-colors"
                   >
                      <div className="flex flex-col md:flex-row md:items-center gap-2 md:gap-8 w-full md:w-auto">
                        <span className="font-['Oswald'] text-xl">{job.title}</span>
                        <div className="flex gap-4">
                           <span className="px-3 py-1 bg-white/10 rounded-full text-xs font-['Oswald'] tracking-widest text-gray-300">{job.dept}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-6 w-full md:w-auto mt-4 md:mt-0 justify-between md:justify-end">
                         <span className="font-['Oswald'] font-light text-gray-400 text-sm">{job.loc}</span>
                         <ArrowRight size={20} className="text-[#5b2c88]" />
                      </div>
                   </motion.div>
                 ))}
              </div>
           </div>
        </section>
      </div>
      <Footer />
    </PageLayout>
  );
}

export function Contact() {
  return (
    <PageLayout className="bg-white">
      <div className="bg-[#4a2066] pb-12 relative">
        <Navigation />
        <div className="pt-40 px-8 max-w-7xl mx-auto">
            <h1 className="text-white font-['Oswald'] font-light text-6xl mb-4">Contact Us</h1>
            <p className="text-white/80 font-['Oswald'] font-light text-xl max-w-2xl">
                Interested in learning more about our platform? Get in touch with our team.
            </p>
        </div>
      </div>
      
      <div className="flex-1 max-w-7xl mx-auto px-8 py-24 w-full grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
            <form className="flex flex-col gap-6">
                <div className="grid grid-cols-2 gap-6">
                    <div className="flex flex-col gap-2">
                        <label className="font-['Oswald'] text-sm uppercase tracking-widest text-gray-500">First Name</label>
                        <input type="text" className="border-b border-gray-300 py-2 focus:outline-none focus:border-[#5b2c88] transition-colors bg-transparent" />
                    </div>
                    <div className="flex flex-col gap-2">
                        <label className="font-['Oswald'] text-sm uppercase tracking-widest text-gray-500">Last Name</label>
                        <input type="text" className="border-b border-gray-300 py-2 focus:outline-none focus:border-[#5b2c88] transition-colors bg-transparent" />
                    </div>
                </div>
                <div className="flex flex-col gap-2">
                    <label className="font-['Oswald'] text-sm uppercase tracking-widest text-gray-500">Email</label>
                    <input type="email" className="border-b border-gray-300 py-2 focus:outline-none focus:border-[#5b2c88] transition-colors bg-transparent" />
                </div>
                <div className="flex flex-col gap-2">
                    <label className="font-['Oswald'] text-sm uppercase tracking-widest text-gray-500">Message</label>
                    <textarea rows={4} className="border-b border-gray-300 py-2 focus:outline-none focus:border-[#5b2c88] transition-colors bg-transparent resize-none" />
                </div>
                <button className="mt-4 bg-[#5b2c88] text-white px-10 py-4 rounded-full font-['Oswald'] font-bold text-xs uppercase tracking-widest w-fit hover:bg-[#4a1a75] transition-colors">
                    Send Message
                </button>
            </form>
        </div>
        
        <div className="bg-gray-50 p-12 rounded-3xl h-fit">
            <h3 className="font-['Oswald'] text-2xl mb-8">Get in Touch</h3>
            <div className="flex flex-col gap-6">
                <div>
                    <h4 className="font-['Oswald'] text-sm uppercase tracking-widest text-gray-500 mb-2">Email</h4>
                    <p className="font-['Oswald'] text-lg">info@endarmolecular.com</p>
                </div>
                <div>
                    <h4 className="font-['Oswald'] text-sm uppercase tracking-widest text-gray-500 mb-2">Phone</h4>
                    <p className="font-['Oswald'] text-lg">+1 555.019.2834</p>
                </div>
                <div>
                    <h4 className="font-['Oswald'] text-sm uppercase tracking-widest text-gray-500 mb-2">Location</h4>
                    <p className="font-['Oswald'] text-lg">
                        123 Science Way<br />
                        South San Francisco, CA 94080
                    </p>
                </div>
            </div>
        </div>
      </div>

      <Footer />
    </PageLayout>
  );
}
