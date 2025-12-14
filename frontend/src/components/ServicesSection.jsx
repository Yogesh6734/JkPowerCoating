import React from 'react';
import { services } from '../mockData';
import { ArrowRight } from 'lucide-react';

const ServicesSection = () => {
  return (
    <section className="py-12 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Our Services</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => (
            <div
              key={service.id}
              className="bg-white rounded-lg overflow-hidden shadow-md hover:shadow-xl transition-shadow duration-300"
            >
              <div className="aspect-video overflow-hidden bg-gray-100">
                <img
                  src={service.items[0].image}
                  alt={service.category}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {service.category}
                </h3>
                <ul className="space-y-2 mb-6">
                  {service.items.map((item) => (
                    <li key={item.id} className="text-sm text-gray-600 flex items-start gap-2">
                      <span className="text-[#00a699] mt-1">•</span>
                      <span>{item.name}</span>
                    </li>
                  ))}
                </ul>
                <button className="flex items-center gap-2 text-[#00a699] font-medium hover:gap-3 transition-all">
                  View Details
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
