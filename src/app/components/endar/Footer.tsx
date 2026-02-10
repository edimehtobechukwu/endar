import React from 'react';
import { ArrowUp } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-white w-full border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-8 py-20">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-20">
          
          {/* Col 1: Brand & Contact */}
          <div className="flex flex-col gap-8">
             <div className="flex items-center gap-2">
                <div className="w-6 h-6 rounded-full border-2 border-[#5b2c88] flex items-center justify-center p-0.5">
                  <div className="w-3 h-3 bg-[#5b2c88] rounded-full" />
                </div>
                <div className="text-[#5b2c88] font-['Oswald'] font-bold text-xs tracking-widest uppercase flex flex-col leading-none">
                  <span>Endar</span>
                  <span>Molecular</span>
                </div>
             </div>
             <div className="flex flex-col gap-1 text-[#4a5565] font-['Oswald'] font-light text-sm">
               <p>info@endarmolecular.com</p>
               <p>+1 555.019.2834</p>
             </div>
          </div>

          {/* Col 2: Navigation */}
          <div className="flex flex-col gap-6">
             <h4 className="text-[#99a1af] font-['Oswald'] font-bold text-[10px] tracking-widest uppercase">
               / Navigation
             </h4>
             <div className="flex flex-col gap-4">
               <Link to="/" className="text-[#1a1a1a] font-['Oswald'] font-normal text-sm hover:text-[#5b2c88] transition-colors">Home</Link>
               <Link to="/technology" className="text-[#1a1a1a] font-['Oswald'] font-normal text-sm hover:text-[#5b2c88] transition-colors">Technology</Link>
               <Link to="/company" className="text-[#1a1a1a] font-['Oswald'] font-normal text-sm hover:text-[#5b2c88] transition-colors">Company</Link>
               <Link to="/careers" className="text-[#1a1a1a] font-['Oswald'] font-normal text-sm hover:text-[#5b2c88] transition-colors">Careers</Link>
               <Link to="/contact" className="text-[#1a1a1a] font-['Oswald'] font-normal text-sm hover:text-[#5b2c88] transition-colors">Contact</Link>
             </div>
          </div>

          {/* Col 3: Social */}
          <div className="flex flex-col gap-6">
             <h4 className="text-[#99a1af] font-['Oswald'] font-bold text-[10px] tracking-widest uppercase">
               / Social
             </h4>
             <div className="flex flex-col gap-4">
               {['LinkedIn', 'Twitter'].map(link => (
                 <a key={link} href="#" className="text-[#1a1a1a] font-['Oswald'] font-normal text-sm hover:text-[#5b2c88] transition-colors">
                   {link}
                 </a>
               ))}
             </div>
          </div>

          {/* Col 4: Scroll Top */}
          <div className="flex justify-start lg:justify-end items-start">
             <button onClick={scrollToTop} className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center hover:bg-gray-100 transition-colors">
               <ArrowUp size={16} className="text-[#1a1a1a]" />
             </button>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-start md:items-center">
           <p className="text-[#99a1af] font-['Oswald'] font-bold text-[10px] tracking-widest uppercase">
             © 2024 Endar Molecular
           </p>
        </div>

      </div>
    </footer>
  );
}
