import React from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import aboutImg from '../../assets/images/about-1.png';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <section id="about" className="py-20 bg-emerald-200">
      <div className="container mx-auto px-4 md:px-6">
        <SectionTitle title="About Us" />
        <div className="flex flex-col md:flex-row items-center gap-2">
          <div className="md:w-2/5 w-full flex justify-center box-border max-h-130 ">
            <img
              className="rounded-lg shadow-lg object-cover"
              src={aboutImg}
              alt="Ripple Green Team"
            />
          </div>
          <div className="md:w-3/5 w-full font-sans rounded-bl-lg">
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="shadow-xl/30 p-4 rounded-lg bg-green-100 mb-4"
            >
              <p className="text-lg text-gray-600 text-justify">
                Ripple Green Integrated Limited is a dynamic Nigerian company committed to delivering sustainable, technology-driven solutions across key sectors of the economy. With a diversified portfolio in Tech, Real Estate, Transportation, and Agriculture, we harness innovation to solve real-world problems and empower communities. Registered as a limited liability company under the Corporate Affairs Commission (CAC), we operate with integrity, agility, and a deep sense of purpose.
              </p>
            </motion.article>
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              viewport={{ once: true }}
              className="shadow-xl/30 p-4 rounded-lg bg-green-50 ml-5"
            >
              <h3 className="text-xl font-bold text-green-800 mb-2">Our Vision</h3>
              <p className="text-gray-700">
                To be Africa's most innovative and impactful company across technology, infrastructure, and agriculture–powering progress in every sector we serve.
              </p>
            </motion.article>
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              viewport={{ once: true }}
              className="shadow-xl/30 p-4 rounded-lg bg-green-50 mt-4 ml-10"
            >
              <h3 className="text-xl font-bold text-green-800 mb-2">Our Mission</h3>
              <ul className="space-y-2 text-gray-700">
                <li><span className="text-green-600 mr-2">•</span>To deliver cutting-edge AI and tech-based solutions tailored to African needs</li>
                <li><span className="text-green-600 mr-2">•</span>To revolutionize transport and logistics efficiency</li>
                <li><span className="text-green-600 mr-2">•</span>To create smart, accessible real estate developments</li>
                <li><span className="text-green-600 mr-2">•</span>To modernize and scale agricultural value chains</li>
              </ul>
            </motion.article>
          </div>
        </div>
      </div>
      <div className="flex justify-center mt-6">
        <Link
          to="/know-more"
          className="px-6 py-2 bg-green-700 text-white rounded-lg shadow hover:bg-green-800 transition-colors inline-block"
        >
          Know More
        </Link>
      </div>
    </section>
  );
};

export default About;