import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import Image from '../ui/Image';
import techIcon from '../../assets/icons/tech.svg';
import realEstateIcon from '../../assets/icons/real-estate.svg';
import transportationIcon from '../../assets/icons/transportation.svg';
import agricultureIcon from '../../assets/icons/agriculture.svg';

const BusinessAreas = () => {
  const areas = [
    {
      title: "Tech & AI Solutions",
      items: [
        "Custom AI and automation tools",
        "E-commerce development platforms",
        "Software-as-a-Service (SaaS) products for African markets"
      ],
      icon: techIcon,
      color: "bg-blue-100"
    },
    {
      title: "Real Estate",
      items: [
        "Affordable smart housing",
        "Commercial property development",
        "Real estate investment and management services"
      ],
      icon: realEstateIcon,
      color: "bg-amber-100"
    },
    {
      title: "Transportation & Logistics",
      items: [
        "Urban mobility platforms",
        "On-demand delivery and logistics infrastructure",
        "Fleet management systems and apps"
      ],
      icon: transportationIcon,
      color: "bg-purple-100"
    },
    {
      title: "Agriculture",
      items: [
        "Agro-tech solutions and platforms",
        "Mechanized farming and greenhouse projects",
        "Supply chain and produce distribution networks"
      ],
      icon: agricultureIcon,
      color: "bg-green-100"
    }
  ];

  return (
    <section id="business" className="py-20 bg-white font-sans">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle title="Our Business Areas" />
        
        <div className="grid md:grid-cols-2 gap-8 font-sans">
          {areas.map((area, index) => (
            <motion.div
              key={area.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className={`p-6 ${area.color} h-full`}>
                <div className="flex items-center mb-4">
                  <Image 
                    src={area.icon} 
                    alt={area.title} 
                    className="h-13 w-15 mr-3" 
                  />
                  <h3 className="text-xl font-bold text-gray-800">{area.title}</h3>
                </div>
                <ul className="space-y-2">
                  {area.items.map((item) => (
                    <li key={item} className="flex items-start">
                      <span className="text-green-600 mr-2">•</span>
                      <span className="text-gray-700">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BusinessAreas;