import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import Image from '../ui/Image';
import innovationIcon from '../../assets/icons/values/innovation.svg';
import excellenceIcon from '../../assets/icons/values/excellence.svg';
import integrityIcon from '../../assets/icons/values/integrity.svg';
import peopleIcon from '../../assets/icons/values/people.svg';
import sustainabilityIcon from '../../assets/icons/values/sustainability.svg';

const Values = () => {
  const values = [
    {
      title: "Innovation",
      description: "We embrace emerging technologies and novel ideas.",
      icon: innovationIcon
    },
    {
      title: "Excellence",
      description: "We strive for superior performance in every project.",
      icon: excellenceIcon
    },
    {
      title: "Integrity",
      description: "We uphold transparency and trust in every transaction.",
      icon: integrityIcon
    },
    {
      title: "People-Centered",
      description: "We design with the end-user in mind.",
      icon: peopleIcon
    },
    {
      title: "Sustainability",
      description: "We prioritize long-term impact over short-term gain.",
      icon: sustainabilityIcon
    }
  ];

  return (
    <section id="values" className="py-20 bg-green-100">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle title="Our Core Values" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">
          {values.map((value, index) => (
            <motion.div
              key={value.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="h-full text-center p-6 bg-white hover:shadow-lg transition-shadow font-sans">
                <div className="flex justify-center mb-4">
                  <Image 
                    src={value.icon} 
                    alt={value.title} 
                    className="h-12 w-13" 
                  />
                </div>
                <h3 className="text-xl font-bold text-green-800 mb-2">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Values;