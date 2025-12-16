import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';

const Services = () => {
  const services = [
    {
      title: "AI-powered Software Development",
      description: "Custom solutions leveraging artificial intelligence for African markets."
    },
    {
      title: "Smart Home & Real Estate Solutions",
      description: "Innovative technology integration for modern living spaces."
    },
    {
      title: "Agricultural Production & Agro-processing",
      description: "End-to-end solutions from farm to market with modern techniques."
    },
    {
      title: "E-commerce & Marketplace Platform Creation",
      description: "Building digital marketplaces tailored to local business needs."
    },
    {
      title: "Fleet & Logistics System Deployment",
      description: "Efficient management systems for transportation and delivery services."
    },
    {
      title: "Real Estate Advisory & Investment Planning",
      description: "Expert guidance for property investment and development projects."
    }
  ];

  return (
    <section id="services" className="py-20 bg-green-50 font-sans">
      <div className="container mx-auto px-4 md:px-6 font-sans">
        <SectionTitle title="Our Services" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full p-6 bg-white hover:shadow-lg transition-shadow">
                <h3 className="text-xl font-bold text-green-800 mb-3">{service.title}</h3>
                <p className="text-gray-600">{service.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;