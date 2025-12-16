import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SectionTitle from '../ui/SectionTitle';
import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const validateForm = (data) => {
    const errors = {};
    if (!data.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) {
      errors.email = 'Invalid email address';
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const errors = validateForm(formData);
    if (Object.keys(errors).length > 0) {
      alert(errors.email);
      return;
    }

    const googleFormData = new FormData();
    googleFormData.append('entry.85061678', formData.name);
    googleFormData.append('entry.1293805269', formData.email);
    googleFormData.append('entry.945702847', formData.message);

    try {
      const response = await fetch("https://docs.google.com/forms/u/0/d/e/1FAIpQLSf1rrCWorVnK1OPCKYvAH1FulKwsRQlvIaF3kBjOhjNFQLzHg/formResponse", {
        method: 'POST',
        mode: 'no-cors',
        body: googleFormData,
      });

      alert('Thank you for your message! We will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
    } catch (error) {
      console.error('Error:', error);
      alert('Failed to send message. Please try again.');
    }
  };

  return (
    <section id="contact" className="py-20 bg-green-100">
      <div className="container mx-auto px-4 md:px-6 font-serif">
        <SectionTitle title="Contact Us" />
        
        <div className="grid md:grid-cols-2 gap-12 max-w-5xl mx-auto font-sans">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold text-green-800 mb-6">Get In Touch</h3>
            
            <div className="space-y-4 mb-8">
              <div className="flex items-start">
                <MapPin className="text-green-600 mt-1 mr-3" size={20} />
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-gray-700">43 Ruwan Godiya Street, Ungawan Sarki, Kaduna, Nigeria</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Phone className="text-green-600 mr-3" size={20} />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-gray-700">07064652185</p>
                </div>
              </div>
              
              <div className="flex items-center">
                <Mail className="text-green-600 mr-3" size={20} />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-gray-700">ripplegreenintegrated@gmail.com</p>
                </div>
              </div>
            </div>
            
            <div className="bg-white p-6 rounded-lg">
              <h4 className="text-lg font-bold text-green-800 mb-2">Our Slogan</h4>
              <p className="text-gray-700 font-bold italic animate-pulse">"Innovation isn't a department; it's how we operate."</p>
              <p className="mt-4 text-gray-700">Let's build a better future, together.</p>
            </div>
          </motion.div>
          
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <form onSubmit={handleSubmit} className=" bg-gradient-to-br from-purple-300 via-green-500 to-cyan-400 p-6 rounded-lg shadow-sm">
              <h3 className="text-xl font-bold text-green-800 mb-6">Send us a Message</h3>
              
              <div className="mb-4 ">
                <label htmlFor="name" className="block text-gray-700 mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border shadow-xl border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                  required
                />
              </div>
              
              <div className="mb-4">
                <label htmlFor="email" className="block text-gray-700 mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-2 border shadow-xl border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                  required
                />
              </div>
              
              <div className="mb-6">
                <label htmlFor="message" className="block text-gray-700 mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  rows="5"
                  className="w-full px-4 py-2 border shadow-xl border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-green-600"
                  required
                ></textarea>
              </div>
              
              <button
                type="submit"
                className="bg-green-700 hover:bg-green-800 text-white px-6 py-3 rounded-md font-medium transition-colors w-full"
              >
                Send Message
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;