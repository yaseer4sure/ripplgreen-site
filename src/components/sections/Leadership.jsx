import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import Card from '../ui/Card';
import Image from '../ui/Image';
import yazidPhoto from '../../assets/images/leaders/yazid.jpg';
import idrisPhoto from '../../assets/images/leaders/idris.jpg';
import labeebPhoto from '../../assets/images/leaders/labeeb.jpg';

const Leadership = () => {
  const team = [
    {
      name: "Yazid S. Mikail",
      role: "CEO / Founder",
      bio: "Visionary leader with expertise in multi-sector integration and innovation.",
      photo: yazidPhoto
    },
    {
      name: "Idris Muhammad",
      role: "CTO",
      bio: "Technology expert specializing in AI solutions and digital transformation.",
      photo: idrisPhoto
    },
    {
      name: "Labeeb Sani",
      role: "Operations Manager",
      bio: "Operations management professional with extensive experience in logistics and project execution.",
      photo: labeebPhoto
    }
  ];

  return (
    <section id="leadership" className="py-20 bg-green-50">
      <div className="container mx-auto px-4 md:px-6 font-serif">
        <SectionTitle title="Our Leadership" />
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 font-sans">
          {team.map((member, index) => (
            <motion.div
              key={member.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Card className="text-center p-6 bg-white">
                <div className="w-32 h-32 mx-auto mb-4 overflow-hidden rounded-full">
                  <Image 
                    src={member.photo} 
                    alt={member.name} 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <h3 className="text-xl font-bold text-gray-800 mb-1">{member.name}</h3>
                <p className="text-green-600 font-medium mb-3">{member.role}</p>
                <p className="text-gray-600">{member.bio}</p>
              </Card>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 bg-white p-6 rounded-lg shadow-sm max-w-3xl mx-auto"
        >
          <h3 className="text-xl font-bold text-green-800 mb-4 font-serif">Corporate Structure</h3>
          <div className="grid md:grid-cols-2 gap-4 font-sans">
            <div>
              <p className="font-medium">Legal Form:</p>
              <p className="text-gray-600">Private Limited Company (Ltd)</p>
            </div>
            <div>
              <p className="font-medium">CAC Registered:</p>
              <p className="text-gray-600">8250645</p>
            </div>
            <div>
              <p className="font-medium">Governance Model:</p>
              <p className="text-gray-600">Executive-led with strategic advisory oversight</p>
            </div>
            <div>
              <p className="font-medium">Ownership:</p>
              <p className="text-gray-600">Limited by shares</p>
            </div>
            <div className="md:col-span-2">
              <p className="font-medium">Compliance:</p>
              <p className="text-gray-600">Fully aligned with Nigerian corporate regulations</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Leadership;