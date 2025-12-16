import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ChevronDown, ChevronUp, Users, Target, Eye, Globe, Award, BookOpen } from 'lucide-react';
import img1 from '../../assets/images/RG-3 (1).jpg';
import img2 from '../../assets/images/RG-3 (2).jpg';
import img3 from '../../assets/images/RG-3 (3).png';
import img4 from '../../assets/images/RG-3 (4).png';


import avatarYazid from '../../assets/images/leaders/yazid.jpg';
import avatarIdris from '../../assets/images/leaders/idris.jpg';
import avatarBDM from '../../assets/images/leaders/bdm.jpg';
import avatarLabeeb from '../../assets/images/leaders/labeeb.jpg';
import avatarMarketing from '../../assets/images/leaders/marketing.jpg';
import avatarYaseer from '../../assets/images/leaders/yaseer.jpg';

const knowMore = () => {
  const [activeTab, setActiveTab] = useState('mission');
  const [showFullTeam, setShowFullTeam] = useState(false);
  const [currentImage, setCurrentImage] = useState(0);

  const tabs = [
    { id: 'mission', label: 'Our Mission', icon: Target },
    { id: 'vision', label: 'Our Vision', icon: Eye },
    { id: 'values', label: 'Our Values', icon: Award },
    { id: 'story', label: 'Our Story', icon: BookOpen }
  ];

  const content = {
    mission: {
      title: "Driving Innovation Across Sectors",
      description: "Ripple Green Integrated Limited is committed to delivering sustainable, technology-driven solutions across key sectors of the Nigerian economy. We harness innovation to solve real-world problems and empower communities.",
      points: [
        "Deliver cutting-edge AI and tech solutions tailored to African needs",
        "Revolutionize transport and logistics efficiency",
        "Create smart, accessible real estate developments",
        "Modernize and scale agricultural value chains"
      ]
    },
    vision: {
      title: "Africa's Most Innovative Company",
      description: "Our vision is to be Africa's foremost innovator across technology, infrastructure, and agriculture, powering progress in every sector we serve.",
      points: [
        "Become the leading tech innovator in West Africa by 2030",
        "Transform urban development with smart city solutions",
        "Pioneer sustainable agricultural practices across the continent",
        "Build integrated platforms that connect communities and businesses"
      ]
    },
    values: {
      title: "Our Core Values",
      description: "At Ripple Green, our values guide everything we do, from project conception to execution and community impact.",
      points: [
        { name: "Innovation", description: "We embrace emerging technologies and novel ideas to solve complex challenges." },
        { name: "Excellence", description: "We strive for superior performance in every project we undertake." },
        { name: "Integrity", description: "We uphold transparency and trust in every transaction and relationship." },
        { name: "Sustainability", description: "We prioritize long-term impact over short-term gain in all our endeavors." }
      ]
    },
    story: {
      title: "Our Journey",
      description: "Founded in Nigeria, Ripple Green Integrated Limited began with a simple idea: to create integrated solutions that address Africa's unique challenges through technology and innovation.",
      points: [
        { year: "2022", event: "Company founded with focus on agricultural technology" },
        { year: "2023", event: "Expanded into logistics and transportation solutions" },
        { year: "2024", event: "Launched first smart housing project in Kaduna" },
        { year: "2025", event: "Developed an AI platform that help understand climate challenges in local languages" },
      ]
    }
  };

  const stats = [
    { number: "3+", label: "Years of Excellence" },
    { number: "4", label: "Key Sectors" },
    { number: "20+", label: "Dedicated Team Members" },
    { number: "50+", label: "Projects Completed" }
  ];

  const mainTeam = [
    {
      name: "Yazid S. Mikail",
      role: "CEO / Founder",
      bio: "Yazid founded Ripple Green with a vision to combine technology and sustainable development. He has 8+ years leading cross-disciplinary teams in agtech and infrastructure projects, and focuses on strategy, partnerships, and product vision.",
      avatar: avatarYazid
    },
    {
      name: "princess Martins",
      role: "Business Development Manager",
      bio: "Leads business growth, partnerships and market strategy. Skilled in stakeholder engagement, opportunity assessment and unlocking new revenue streams across West Africa.",
      avatar: avatarBDM
    },
    {
      name: "Idris Muhammad",
      role: "CTO",
      bio: "Idris oversees all technical initiatives and platform architecture. With experience in scalable backend systems and AI integration, he ensures our products are robust, secure and fit for local contexts.",
      avatar: avatarIdris
    }
  ];

  const extraTeam = [
    {
      name: "Labeeb Sani",
      role: "Operations Manager",
      bio: "Responsible for operational excellence, Labeeb coordinates field operations, vendor management and process improvements to ensure timely delivery and high quality.",
      avatar: avatarLabeeb
    },
    {
      name: "Amira Jafaru",
      role: "Marketing Lead",
      bio: "Drives brand strategy and communications. Focused on digital marketing, community outreach and positioning Ripple Green’s solutions for maximum impact.",
      avatar: avatarMarketing
    },
    {
      name: "Yaseer S. Mikail",
      role: "Lead Developer",
      bio: "Lead developer responsible for building web and mobile solutions. Yaseer specializes in frontend engineering, UX, and integrating devices with cloud platforms.",
      avatar: avatarYaseer
    }
  ];

  const images = [img1, img2, img3, img4];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 3000); 
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-green-50 to-emerald-50">
      <div className="container mx-auto px-4 md:px-6">
        {/* Header Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="px-7"
        >
          <h2 className="text-4xl md:text-5xl font-serif text-green-800 my-8 text-center">
            About Ripple Green
          </h2>
          
          <article className="prose lg:prose-xl max-w-none">
            {/* Image Carousel */}
            <div className="float-none md:float-right md:ml-8 md:mb-4 w-full md:w-1/2 rounded-xl overflow-hidden relative">
              <div className="relative aspect-video">
                {images.map((image, index) => (
                  <motion.img
                    key={index}
                    src={image}
                    alt={`Ripple Green Showcase ${index + 1}`}
                    className="absolute top-0 left-0 w-full h-full object-cover rounded-xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: index === currentImage ? 1 : 0 }}
                    transition={{ duration: 0.5 }}
                  />
                ))}
                
                {/* Navigation Dots */}
                <div className="absolute bottom-4 left-0 right-0 flex justify-center gap-2">
                  {images.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImage(index)}
                      className={`w-2 h-2 rounded-full transition-all ${
                        currentImage === index ? 'bg-white w-4' : 'bg-white/50'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Text that wraps around the image */}
            <div className="mt-4 md:mt-0 font-serif">
              <p className="text-xl text-gray-600 text-justify">
                At Ripple Green, we are deeply committed to the Sustainable Development Goals (SDGs), 
                embedding innovation, resilience, and inclusivity at the core of everything we do. 
                Across our key sectors of operation; Technology, Real Estate, Transportation, and 
                Agriculture—we are advancing sustainability through smart, tech-driven solutions 
                that empower people and protect the planet.
              </p>
              <p className="text-xl text-gray-600 text-justify mt-4">
                From developing AI-powered platforms that enhance business efficiency, to creating 
                affordable smart housing and eco-friendly transport systems, and modernizing 
                agricultural value chains for food security, our integrated approach ensures that 
                growth is both responsible and regenerative. Guided by our values of integrity, 
                innovation, and people-centered design, we are building the foundation for a 
                greener, smarter, and more sustainable Africa.
              </p>
            </div>
          </article>
        </motion.div>

        {/* Stats Section */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          viewport={{ once: true }}
          className="w-full py-12 px-4 my-16" // Added background and padding
        >
          <div className="container mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-4xl font-bold text-green-700 mb-2">{stat.number}</div>
                  <div className="text-grey-100 font-sans">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Tab Navigation */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          viewport={{ once: true }}
          className="flex flex-wrap justify-center gap-2 mb-12"
        >
          {tabs.map((tab) => {
            const IconComponent = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center px-6 py-3 rounded-full transition-all ${
                  activeTab === tab.id 
                    ? 'bg-green-700 text-white ' 
                    : 'bg-white text-gray-700 border border-green-200 hover:bg-emerald-100'
                }`}
              >
                <IconComponent size={18} className="mr-2" />
                {tab.label}
              </button>
            );
          })}
        </motion.div>

        {/* Tab Content */}
        <motion.div 
          key={activeTab}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="bg-white rounded-2xl shadow-lg p-8 mb-16"
        >
          <h3 className="text-2xl font-bold text-green-800 mb-4">{content[activeTab].title}</h3>
          <p className="text-gray-600 mb-6">{content[activeTab].description}</p>
          
          <div className="space-y-4">
            {activeTab === 'values' ? (
              content[activeTab].points.map((value, index) => (
                <div key={index} className="p-4 bg-green-50 rounded-lg">
                  <h4 className="font-bold text-green-700 mb-2">{value.name}</h4>
                  <p className="text-gray-700">{value.description}</p>
                </div>
              ))
            ) : activeTab === 'story' ? (
              <div className="relative pl-8 border-l-2 border-green-200">
                {content[activeTab].points.map((item, index) => (
                  <div key={index} className="mb-6 relative">
                    <div className="absolute -left-9 w-6 h-6 bg-green-600 rounded-full flex items-center justify-center text-white font-bold">
                      {index + 1}
                    </div>
                    <div className="text-sm font-semibold text-green-700">{item.year}</div>
                    <div className="text-gray-700">{item.event}</div>
                  </div>
                ))}
              </div>
            ) : (
              <ul className="space-y-3">
                {content[activeTab].points.map((point, index) => (
                  <li key={index} className="flex items-start">
                    <div className="bg-green-100 p-1 rounded-full mr-3 mt-1">
                      <div className="w-2 h-2 bg-green-600 rounded-full"></div>
                    </div>
                    <span className="text-gray-700">{point}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </motion.div>

        {/* Team Preview */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <h3 className="text-3xl font-bold text-green-800 mb-4">Our Leadership</h3>
          <p className="text-gray-600 max-w-2xl mx-auto mb-8">
            Meet the visionary team driving innovation and growth at Ripple Green Integrated Limited.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {mainTeam.map((member, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-md text-left">
                <div className="flex flex-col md:flex-row items-center md:items-start gap-4 mb-4">
                  <img
                    src={member.avatar}
                    alt={member.name}
                    className="w-24 h-24 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="text-center md:text-left">
                    <h4 className="text-xl font-bold text-gray-800">{member.name}</h4>
                    <p className="text-green-600 font-medium">{member.role}</p>
                  </div>
                </div>
                <p className="text-gray-700 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
          
          {!showFullTeam && (
            <button
              className="mt-10 px-6 py-3 bg-green-700 hover:bg-green-800 text-white rounded-full transition-colors"
              onClick={() => setShowFullTeam(true)}
            >
              Meet Our Full Team
            </button>
          )}

          {showFullTeam && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8"
            >
              {extraTeam.map((member, index) => (
                <div key={index} className="bg-white p-6 rounded-xl shadow-md text-left">
                  <div className="flex flex-col md:flex-row items-center md:items-start gap-4 mb-4">
                    <img
                      src={member.avatar}
                      alt={member.name}
                      className="w-24 h-24 rounded-full object-cover flex-shrink-0"
                    />
                    <div className="text-center md:text-left">
                      <h4 className="text-xl font-bold text-gray-800">{member.name}</h4>
                      <p className="text-green-600 font-medium">{member.role}</p>
                    </div>
                  </div>
                  <p className="text-gray-700 text-sm">{member.bio}</p>
                </div>
              ))}
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
};

export default knowMore;