import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';

const Partnerships = () => {
  return (
    <section id="partnerships" className="py-20 bg-white ">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle title="Strategic Partnerships & Growth Strategy" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto mb-12"
        >
          <h3 className="text-2xl font-bold text-green-800 mb-6 font-serif">Strategic Partnerships</h3>
          <div className="grid md:grid-cols-2 gap-6 font-sans">
            <div className="bg-green-50 p-6 rounded-lg">
              <h4 className="font-bold text-lg mb-2">Tech Partners</h4>
              <p className="text-gray-700">Tech incubators & innovation hubs</p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h4 className="font-bold text-lg mb-2">Agricultural Partners</h4>
              <p className="text-gray-700">Agricultural cooperatives and export agencies</p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h4 className="font-bold text-lg mb-2">Real Estate Partners</h4>
              <p className="text-gray-700">Real estate developers and investors</p>
            </div>
            <div className="bg-green-50 p-6 rounded-lg">
              <h4 className="font-bold text-lg mb-2">Government Partners</h4>
              <p className="text-gray-700">Government infrastructure agencies (transportation & logistics)</p>
            </div>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto"
        >
          <h3 className="text-2xl font-bold text-green-800 mb-6 font-serif">Market & Growth Strategy</h3>
          
          <div className="mb-8 font-sans">
            <h4 className="font-bold text-lg text-green-700 mb-2">Short Term:</h4>
            <p className="text-gray-700">Build proprietary tech platforms and pilot real estate and agro-projects</p>
          </div>
          
          <div className="mb-8 font-sans">
            <h4 className="font-bold text-lg text-green-700 mb-2">Mid Term:</h4>
            <p className="text-gray-700">Expand operations across major Nigerian cities</p>
          </div>
          
          <div className="mb-8 font-sans">
            <h4 className="font-bold text-lg text-green-700 mb-2">Long Term:</h4>
            <p className="text-gray-700">Scale across Africa, license platforms, and attract institutional investors</p>
          </div>
          
          <div className='font-sans'>
            <h4 className="font-bold text-lg text-green-700 mb-2">Revenue Streams:</h4>
            <p className="text-gray-700">Platform usage, service contracts, product sales, and B2B partnerships</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Partnerships;