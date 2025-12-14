import React, { useState } from 'react';
import { Menu, Phone, Mail, ChevronDown, Star } from 'lucide-react';
import { companyData, navigationLinks } from '../mockData';

const Header = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  return (
    <>
      {/* Top Bar */}
      <div className="bg-[#00a699] text-white py-2 px-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-sm">
          <div className="flex items-center gap-2">
            <span className="font-medium">IndiaMART</span>
            <span className="text-white/80">is a member of IndiaMART</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <header className="bg-white shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            {/* Company Info */}
            <div className="flex-1">
              <h1 className="text-2xl font-bold text-gray-900 mb-1">
                {companyData.name}
              </h1>
              <div className="flex items-center gap-4 text-sm text-gray-600">
                <span>{companyData.location}</span>
                <span className="flex items-center gap-1">
                  <Star className="w-4 h-4 fill-orange-400 text-orange-400" />
                  {companyData.rating} ({companyData.reviewCount})
                </span>
                <span>{companyData.yearsInBusiness} yrs</span>
              </div>
              <div className="text-xs text-gray-500 mt-1">
                GST - {companyData.gst}
              </div>
            </div>

            {/* Contact Actions */}
            <div className="flex items-center gap-3">
              <button className="flex items-center gap-2 px-6 py-2.5 bg-[#00a699] text-white rounded hover:bg-[#008c81] transition-colors">
                <Phone className="w-4 h-4" />
                View Mobile Number
              </button>
              <button className="flex items-center gap-2 px-6 py-2.5 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors">
                <Mail className="w-4 h-4" />
                Contact Supplier
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="mt-4 border-t pt-3">
            <div className="flex items-center gap-1">
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2"
              >
                <Menu className="w-5 h-5" />
              </button>
              
              <div className="hidden lg:flex items-center gap-6">
                {navigationLinks.map((link) => (
                  <div
                    key={link.id}
                    className="relative group"
                    onMouseEnter={() => link.submenu && setOpenSubmenu(link.id)}
                    onMouseLeave={() => setOpenSubmenu(null)}
                  >
                    <a
                      href={link.path}
                      className="flex items-center gap-1 text-gray-700 hover:text-[#00a699] py-2 transition-colors font-medium"
                    >
                      {link.name}
                      {link.submenu && <ChevronDown className="w-4 h-4" />}
                    </a>
                    
                    {link.submenu && openSubmenu === link.id && (
                      <div className="absolute top-full left-0 mt-1 bg-white shadow-lg rounded-md py-2 min-w-[280px] z-50">
                        {link.submenu.map((section, idx) => (
                          <div key={idx} className="px-4 py-2">
                            <div className="font-semibold text-sm text-gray-900 mb-2">
                              {section.name}
                            </div>
                            <ul className="space-y-1">
                              {section.items.map((item, itemIdx) => (
                                <li key={itemIdx}>
                                  <a
                                    href="#"
                                    className="text-sm text-gray-600 hover:text-[#00a699] hover:pl-2 transition-all block py-1"
                                  >
                                    {item}
                                  </a>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
                <button className="px-4 py-2 border border-[#00a699] text-[#00a699] rounded hover:bg-[#00a699] hover:text-white transition-colors">
                  Download Brochure
                </button>
              </div>
            </div>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
