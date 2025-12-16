import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';
import heroBg from '../../assets/images/hero-bg.jpg';

const Hero = () => {
  const scrollToAbout = () => {
    document.querySelector('#about').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="home" 
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
      style={{
        backgroundImage: `url(${heroBg})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="absolute inset-0 bg-black opacity-40"></div>
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto text-white"
        ><h1 className='text-3xl md:text-5xl animate-pulse font-semibold mb-4 font-serif'>
          Welcome to
        </h1>
          <h1 className="text-4xl md:text-6xl font-bold mb-4 font-semibold mb-4 bg-gradient-to-r from-teal-400 to-blue-300 via-green-400  bg-clip-text text-transparent">
            Ripple Green Integrated Limited
          </h1>
          <p className="text-xl md:text-2xl mb-8">
            Driving Innovation Across Sectors
          </p>
          <div className="flex flex-wrap justify-center gap-4 mb-10">
            {['Tech', 'Real Estate', 'Transportation', 'Agriculture'].map((industry) => (
              <span key={industry} className="bg-green-600 text-white px-4 py-2 rounded-full text-sm md:text-base">
                {industry}
              </span>
            ))}
          </div>
          <button 
            onClick={scrollToAbout}
            className="bg-green-700 hover:bg-green-800 text-white px-8 py-3 rounded-full font-medium flex items-center mx-auto transition-colors"
          >
            Learn More
            <ArrowDown className="ml-2" size={20} />
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;