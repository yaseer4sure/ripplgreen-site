import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';

const Advantage = () => {
  const advantages = [
    {
      title: "Multi-sector Expertise",
      description: "Unified approach to solving complex challenges."
    },
    {
      title: "Tech-First DNA",
      description: "We lead with innovation across all services."
    },
    {
      title: "Local Knowledge, Global Thinking",
      description: "Deep understanding of Nigerian realities with scalable global solutions."
    },
    {
      title: "Young, Agile Team",
      description: "Bold, responsive, and highly skilled professionals."
    },
    {
      title: "Integrated Platforms",
      description: "Cross-sector synergies deliver higher value."
    }
  ];

  return (
    <section id="advantage" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6 font-serif">
        <SectionTitle title="Our Competitive Advantage" />
        
        <div className="max-w-4xl mx-auto font-sans">
          {advantages.map((advantage, index) => (
            <motion.div
              key={advantage.title}
              initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className={`flex ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center mb-10`}
            >
              <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center text-2xl font-bold text-green-800 flex-shrink-0 mr-4">
                {index + 1}
              </div>
              <div className="bg-green-50 p-6 rounded-lg">
                <h3 className="text-xl font-bold text-green-800 mb-2">{advantage.title}</h3>
                <p className="text-gray-700">{advantage.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Advantage;