import React from 'react';
import { Facebook, Twitter, Linkedin } from 'lucide-react';

const Footer = () => {
  const footerSections = [
    {
      title: "About IndiaMART",
      links: [
        "About Us",
        "IndiaMART Export",
        "Join Sales",
        "Success Stories",
        "Press Section",
        "Advertise with Us"
      ]
    },
    {
      title: "Support",
      links: [
        "Jobs & Careers",
        "Help",
        "Feedback",
        "Complaints",
        "Customer Care",
        "Contact Us"
      ]
    },
    {
      title: "Suppliers Tool Kit",
      links: [
        "Sell on IndiaMART",
        "Latest BuyLead",
        "Learning Centre",
        "Ship With IndiaMART",
        "Pay With IndiaMART"
      ]
    },
    {
      title: "Buyers Tool Kit",
      links: [
        "Post Your Requirement",
        "Products You Buy",
        "Search Products & Suppliers",
        "Pay With IndiaMART"
      ]
    }
  ];

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* CTA Section */}
      <div className="bg-gradient-to-r from-[#00a699] to-[#008c81] py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center text-white">
            <h2 className="text-2xl font-bold mb-4">
              Tell us what you need, and we'll help you get quotes
            </h2>
            <div className="max-w-2xl mx-auto">
              <div className="flex flex-col sm:flex-row gap-4">
                <input
                  type="text"
                  placeholder="Enter product/service name"
                  className="flex-1 px-4 py-3 rounded text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                />
                <button className="px-8 py-3 bg-orange-500 text-white font-medium rounded hover:bg-orange-600 transition-colors">
                  Get Quotes
                </button>
              </div>
              <p className="text-sm mt-3 text-white/80">
                I agree to the terms and privacy policy
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
            {footerSections.map((section, index) => (
              <div key={index}>
                <h3 className="text-white font-semibold mb-4">{section.title}</h3>
                <ul className="space-y-2">
                  {section.links.map((link, linkIndex) => (
                    <li key={linkIndex}>
                      <a
                        href="#"
                        className="text-sm hover:text-[#00a699] transition-colors"
                      >
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Social Links */}
          <div className="border-t border-gray-700 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div className="flex items-center gap-4">
                <span className="text-sm">Follow us on:</span>
                <div className="flex gap-3">
                  <a
                    href="#"
                    className="p-2 bg-gray-800 rounded-full hover:bg-[#00a699] transition-colors"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="p-2 bg-gray-800 rounded-full hover:bg-[#00a699] transition-colors"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a
                    href="#"
                    className="p-2 bg-gray-800 rounded-full hover:bg-[#00a699] transition-colors"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
              
              <div className="text-sm text-center md:text-right">
                <p className="mb-2">
                  <a href="#" className="hover:text-[#00a699]">Terms of Use</a>
                  {" - "}
                  <a href="#" className="hover:text-[#00a699]">Privacy Policy</a>
                  {" - "}
                  <a href="#" className="hover:text-[#00a699]">Link to Us</a>
                </p>
                <p className="text-gray-500">
                  Copyright © 1996-2025 IndiaMART InterMESH Ltd. All rights reserved.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
