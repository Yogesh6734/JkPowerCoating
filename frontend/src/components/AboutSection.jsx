import React from 'react';
import { companyData } from '../mockData';
import { Building2, Scale, TrendingUp, Calendar, Users, FileCheck } from 'lucide-react';

const AboutSection = () => {
  const companyInfo = [
    {
      icon: Building2,
      label: "Nature of Business",
      value: companyData.natureOfBusiness
    },
    {
      icon: Scale,
      label: "Legal Status of Firm",
      value: companyData.legalStatus
    },
    {
      icon: TrendingUp,
      label: "Annual Turnover",
      value: companyData.annualTurnover
    },
    {
      icon: Calendar,
      label: "GST Registration Date",
      value: companyData.gstDate
    },
    {
      icon: Users,
      label: "Total Number of Employees",
      value: companyData.employees
    },
    {
      icon: FileCheck,
      label: "GST Number",
      value: companyData.gst
    }
  ];

  return (
    <section className="py-12 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">About Us</h2>
          <p className="text-gray-700 leading-relaxed">
            Established in {companyData.established}, <span className="font-semibold">{companyData.name}</span> is the best-known firm involved in Services Provider of Powder Coating Service, Electro-color Anodizing Services, Colored Anodizing Services, etc. We provide high-quality anodizing solutions with state-of-the-art facilities and experienced professionals dedicated to delivering excellence in surface treatment services.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {companyInfo.map((info, index) => {
            const Icon = info.icon;
            return (
              <div
                key={index}
                className="flex items-start gap-4 p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <div className="p-2 bg-[#00a699] bg-opacity-10 rounded-lg">
                  <Icon className="w-6 h-6 text-[#00a699]" />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-gray-600 mb-1">{info.label}</div>
                  <div className="font-semibold text-gray-900">{info.value}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
