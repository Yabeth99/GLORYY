/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion } from 'motion/react';
import logoImage from './logo.png';
import { 
  Car, 
  ShieldCheck, 
  Wrench, 
  Banknote, 
  ChevronDown, 
  ChevronUp, 
  Menu, 
  X, 
  Phone, 
  Mail, 
  MapPin, 
  ArrowRight,
  Star,
  CheckCircle2
} from 'lucide-react';

const CARS = [
  {
    id: 1,
    name: 'Changan E-Star',
    image: 'https://images.unsplash.com/photo-1593941707882-a5bba14938c7?auto=format&fit=crop&q=80&w=800',
    specs: ['Electric', 'Compact', 'Hatchback'],
    price: '2,500,000ETB',
  },
  {
    id: 2,
    name: 'BYD Dolphin',
    image: 'https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&q=80&w=800',
    specs: ['Electric', 'Compact', 'Hatchback'],
    price: '3,200,000ETB',
  },
  {
    id: 5,
    name: 'BYD Song plus',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&q=80&w=800', // Placeholder image - upload your image to the file explorer and replace this URL
    specs: ['Electric', '358 mi Range', 'AWD', '0-60 in 4.2s'],
    price: '6,800,000ETB',
  },
  {
    id: 3,
    name: 'Neta Aya',
    image: 'https://images.unsplash.com/photo-1503376713259-8bbaf8111be2?auto=format&fit=crop&q=80&w=800',
    specs: ['Electric', 'Compact', 'Hatchback'],
    price: '2,800,000ETB',
  },
  {
    id: 4,
    name: 'Audi RS e-tron GT',
    image: 'https://images.unsplash.com/photo-1614200187524-dc4b892acf16?auto=format&fit=crop&q=80&w=800',
    specs: ['Electric', '637 HP', 'AWD', '0-60 in 3.1s'],
    price: '$140,000',
  },
];

const FAQS = [
  {
    question: 'How can we confirm the car we purchase has no defects?',
    answer: 'Every vehicle imported by Glory Car Import undergoes a rigorous 150-point inspection by certified mechanics. We provide a comprehensive condition report and a 1-year warranty on all major components.'
  },
  {
    question: 'What are the financing options available?',
    answer: 'We offer flexible financing with as little as 20% down payment. We partner with major banks to provide competitive interest rates and terms up to 72 months.'
  },
  {
    question: 'Do you handle all the import paperwork and customs?',
    answer: 'Yes, our team handles 100% of the import process, including customs clearance, taxes, registration, and delivery directly to your door.'
  },
  {
    question: 'How long does it take to import a custom order?',
    answer: 'Depending on the origin country and shipping routes, custom orders typically take between 4 to 8 weeks to arrive and clear customs.'
  }
];

export default function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <div className="min-h-screen bg-brand-white text-black font-sans selection:bg-brand-dark selection:text-white">
      
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-brand-white text-black">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-20">
            <div className="flex items-center gap-2">
              <img src={logoImage} alt="Glory VIP Car Import" className="h-12 w-auto object-contain mix-blend-multiply" />
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <a href="#home" className="text-sm font-medium text-brand-dark hover:text-brand-light transition-colors">Home</a>
              <a href="#inventory" className="text-sm font-medium text-brand-dark hover:text-brand-light transition-colors">Inventory</a>
              <a href="#financing" className="text-sm font-medium text-brand-dark hover:text-brand-light transition-colors">Financing</a>
              <a href="#about" className="text-sm font-medium text-brand-dark hover:text-brand-light transition-colors">About Us</a>
              <a href="#contact" className="bg-brand-dark hover:bg-brand-light text-white px-6 py-2.5 rounded-sm text-sm font-medium transition-colors">
                Get a Quote
              </a>
            </div>

            <button 
              className="md:hidden text-black hover:text-brand-light"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-brand-white">
            <div className="px-4 pt-2 pb-6 space-y-1">
              <a href="#home" className="block px-3 py-3 text-base font-medium text-brand-dark hover:text-brand-light">Home</a>
              <a href="#inventory" className="block px-3 py-3 text-base font-medium text-brand-dark hover:text-brand-light">Inventory</a>
              <a href="#financing" className="block px-3 py-3 text-base font-medium text-brand-dark hover:text-brand-light">Financing</a>
              <a href="#about" className="block px-3 py-3 text-base font-medium text-brand-dark hover:text-brand-light">About Us</a>
              <a href="#contact" className="block px-3 py-3 text-base font-medium text-brand-light">Get a Quote</a>
            </div>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative pt-20 pb-32 lg:pt-48 lg:pb-64 overflow-hidden bg-brand-white">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80" 
            alt="Luxury Car" 
            className="w-full h-full object-cover opacity-[0.07]"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-brand-white via-brand-white/80 to-transparent" />
        </div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl"
          >
            <h1 className="text-5xl md:text-7xl font-extrabold text-black tracking-tight leading-[1.1]">
              Buy your next car from the <span className="text-brand-dark">leading dealer</span> with flexible financing.
            </h1>
            <p className="mt-6 text-xl text-zinc-600 max-w-2xl">
              Glory Car Import is your premier partner for importing top-tier vehicles. From purchase to maintenance, we handle everything.
            </p>
            <div className="mt-10 flex flex-col sm:flex-row gap-4">
              <a href="#inventory" className="bg-brand-dark hover:bg-brand-light text-white px-8 py-4 rounded-sm text-lg font-semibold transition-colors flex items-center justify-center gap-2">
                Browse Inventory <ArrowRight className="w-5 h-5" />
              </a>
              <a href="#financing" className="bg-brand-white hover:bg-zinc-200 text-black px-8 py-4 rounded-sm text-lg font-semibold transition-colors flex items-center justify-center border border-zinc-200">
                Learn About Financing
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="relative -mt-16 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white shadow-2xl rounded-sm border border-zinc-100 grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-zinc-100">
          {[
            { label: 'Years Experience', value: '15+' },
            { label: 'Cars Imported', value: '5,000+' },
            { label: 'Happy Clients', value: '100%' },
          ].map((stat, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="p-8 text-center"
            >
              <div className="text-4xl font-black text-brand-dark">{stat.value}</div>
              <div className="mt-2 text-sm font-bold text-zinc-500 uppercase tracking-wider">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Latest Arrivals */}
      <section id="inventory" className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-extrabold tracking-tight">
              <span className="text-zinc-400">Latest</span> <span className="text-brand-dark">Arrivals</span>
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {CARS.slice(0, 3).map((car, i) => {
              const isHighlighted = i === 1;
              return (
                <motion.div 
                  key={car.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className={`bg-white rounded-[2rem] p-6 flex flex-col transition-all duration-300 ${
                    isHighlighted 
                      ? 'border-2 border-brand-dark shadow-xl scale-105 z-10' 
                      : 'border border-zinc-100 shadow-sm hover:shadow-md'
                  }`}
                >
                  <div className="flex justify-end mb-2">
                    <span className={`text-xs font-bold px-4 py-1.5 uppercase tracking-wider rounded-full ${
                      isHighlighted ? 'bg-brand-dark text-white' : 'bg-zinc-400 text-white'
                    }`}>
                      New
                    </span>
                  </div>
                  
                  <div className="relative h-48 mb-6 flex items-center justify-center">
                    <img 
                      src={car.image} 
                      alt={car.name}
                      className="max-w-full max-h-full object-contain"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  
                  <div className="flex-grow">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="text-2xl font-black text-black">{car.name}</h3>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-sm ${
                        isHighlighted ? 'bg-red-50 text-brand-dark' : 'bg-zinc-100 text-zinc-500'
                      }`}>
                        NEW
                      </span>
                    </div>
                    <div className="text-zinc-400 font-bold mb-6">
                      2025
                    </div>
                    
                    <div className="flex flex-wrap gap-2 mb-8">
                      {car.specs.slice(0, 3).map((spec, idx) => (
                        <span key={idx} className="bg-zinc-50 text-zinc-600 text-xs font-semibold px-4 py-2 rounded-full">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between pt-4 mt-auto">
                    <button className={`text-sm font-bold transition-colors ${
                      isHighlighted ? 'text-brand-dark hover:text-brand-light' : 'text-zinc-400 hover:text-zinc-600'
                    }`}>
                      Request a quote
                    </button>
                    <button className={`text-sm font-bold flex items-center gap-1 transition-colors ${
                      isHighlighted ? 'text-brand-dark hover:text-brand-light' : 'text-zinc-400 hover:text-zinc-600'
                    }`}>
                      Learn More <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
          
          <div className="mt-16 text-center">
            <a href="#inventory" className="inline-flex items-center gap-2 text-brand-dark font-semibold hover:text-brand-light transition-colors">
              View All Cars <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Financing Banner */}
      <section id="financing" className="bg-brand-dark py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
          >
            <Banknote className="w-16 h-16 text-brand-white mx-auto mb-6" />
            <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">
              Get Your Car with as Little as 20% Down Payment
            </h2>
            <p className="text-brand-white text-xl max-w-2xl mx-auto mb-10">
              We offer flexible financing options tailored to your needs. Drive your dream car home today without breaking the bank.
            </p>
            <button className="bg-black hover:bg-zinc-900 text-white px-8 py-4 rounded-sm text-lg font-semibold transition-colors inline-flex items-center gap-2 shadow-xl">
              Apply for Financing <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section id="about" className="py-24 bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-6">
                More Than Just a <span className="text-brand-light">Car Dealer</span>
              </h2>
              <p className="text-zinc-400 text-lg mb-10">
                We are your long-term partner, from purchase to maintenance. Glory Car Import ensures a seamless experience, providing top-quality vehicles and unmatched customer service.
              </p>
              
              <div className="space-y-8">
                {[
                  { icon: ShieldCheck, title: 'Quality Guarantee', desc: 'Every car undergoes a strict 150-point inspection before delivery.' },
                  { icon: Wrench, title: 'Lifetime Maintenance', desc: 'Our certified service centers are ready to keep your car running perfectly.' },
                  { icon: Car, title: 'Custom Imports', desc: "Can't find what you want? We'll source and import your exact specifications." },
                ].map((feature, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-brand-light/10 rounded-sm flex items-center justify-center">
                      <feature.icon className="w-6 h-6 text-brand-light" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                      <p className="text-zinc-400">{feature.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative h-[600px] rounded-sm overflow-hidden"
            >
              <img 
                src="https://images.unsplash.com/photo-1580273916550-e323be2ae537?auto=format&fit=crop&q=80" 
                alt="Car Service" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
              <div className="absolute bottom-8 left-8 right-8">
                <div className="bg-brand-dark p-6 rounded-sm">
                  <div className="text-3xl font-black text-white mb-2">100%</div>
                  <div className="text-brand-white font-medium">Customer Satisfaction Rate</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 bg-white">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold tracking-tight mb-4">Frequently Asked Questions</h2>
            <p className="text-zinc-600 text-lg">Everything you need to know about importing a car with us.</p>
          </div>

          <div className="space-y-4">
            {FAQS.map((faq, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="border border-zinc-200 rounded-sm overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === i ? null : i)}
                  className="w-full flex items-center justify-between p-6 text-left bg-brand-white hover:bg-zinc-100 transition-colors"
                >
                  <span className="font-bold text-lg">{faq.question}</span>
                  {openFaq === i ? (
                    <ChevronUp className="w-5 h-5 text-brand-dark flex-shrink-0" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-zinc-400 flex-shrink-0" />
                  )}
                </button>
                {openFaq === i && (
                  <div className="p-6 bg-white border-t border-zinc-200 text-zinc-600 leading-relaxed">
                    {faq.answer}
                  </div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-brand-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold tracking-tight mb-4">What Our Customers Say</h2>
            <p className="text-zinc-600 text-lg">Don't just take our word for it.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: 'Michael T.', role: 'Business Owner', text: 'Glory Car Import made the entire process seamless. They handled all the customs paperwork and delivered my Porsche right to my driveway.' },
              { name: 'Sarah L.', role: 'Doctor', text: 'The financing options were incredible. I was able to get my dream EV with just 20% down. Highly recommend their services!' },
              { name: 'David W.', role: 'Corporate Client', text: 'We purchased a fleet of 5 vehicles for our company. The bulk discount and lifetime maintenance agreement made it a no-brainer.' },
            ].map((testimonial, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white p-8 rounded-sm shadow-sm border border-zinc-100"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(5)].map((_, idx) => (
                    <Star key={idx} className="w-5 h-5 fill-brand-light text-brand-light" />
                  ))}
                </div>
                <p className="text-zinc-600 italic mb-6 leading-relaxed">"{testimonial.text}"</p>
                <div>
                  <div className="font-bold text-lg">{testimonial.name}</div>
                  <div className="text-brand-dark text-sm font-medium">{testimonial.role}</div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-black text-white pt-20 pb-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
            <div>
              <div className="flex items-center gap-2 mb-6">
                <div className="bg-brand-white p-1.5 rounded-sm inline-flex">
                  <img src={logoImage} alt="Glory VIP Car Import" className="h-12 w-auto object-contain mix-blend-multiply" />
                </div>
              </div>
              <p className="text-zinc-400 leading-relaxed mb-6">
                Ethiopia's premier car importer and supplier. We specialize in bringing you the world's best vehicles with unmatched service.
              </p>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6 uppercase tracking-wider">Quick Links</h3>
              <ul className="space-y-4 text-zinc-400">
                <li><a href="#inventory" className="hover:text-brand-light transition-colors">Browse Inventory</a></li>
                <li><a href="#financing" className="hover:text-brand-light transition-colors">Financing Options</a></li>
                <li><a href="#about" className="hover:text-brand-light transition-colors">About Us</a></li>
                <li><a href="#" className="hover:text-brand-light transition-colors">Corporate Clients</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6 uppercase tracking-wider">Get in Touch</h3>
              <ul className="space-y-4 text-zinc-400">
                <li className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-light flex-shrink-0 mt-1" />
                  <span>123 Import Avenue, Business District, Addis Ababa, Ethiopia</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-brand-light flex-shrink-0" />
                  <span>+251 911 234 567</span>
                </li>
                <li className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-brand-light flex-shrink-0" />
                  <span>sales@glorycarimport.com</span>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6 uppercase tracking-wider">Newsletter</h3>
              <p className="text-zinc-400 mb-4">Subscribe to get the latest arrivals and offers.</p>
              <form className="flex flex-col gap-2" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Your email address" 
                  className="bg-zinc-900 border border-zinc-800 text-white px-4 py-3 rounded-sm focus:outline-none focus:border-brand-light transition-colors"
                />
                <button className="bg-brand-dark hover:bg-brand-light text-white px-4 py-3 rounded-sm font-bold transition-colors">
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-zinc-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-zinc-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Glory Car Import. All rights reserved.</p>
            <div className="flex gap-6">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
