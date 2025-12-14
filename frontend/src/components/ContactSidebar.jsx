import React, { useState } from 'react';
import { Phone, Mail, MessageCircle } from 'lucide-react';
import { companyData } from '../mockData';
import { useToast } from '../hooks/use-toast';

const ContactSidebar = () => {
  const { toast } = useToast();
  const [requirement, setRequirement] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    toast({
      title: "Requirement Submitted",
      description: "We'll get back to you shortly with relevant quotes.",
    });
    setRequirement('');
  };

  return (
    <div className="sticky top-24 space-y-4">
      {/* Quick Contact Card */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Contact Supplier</h3>
        
        <div className="space-y-3">
          <button className="w-full flex items-center justify-center gap-2 py-3 bg-[#00a699] text-white rounded hover:bg-[#008c81] transition-colors">
            <Phone className="w-5 h-5" />
            View Mobile Number
          </button>
          
          <button className="w-full flex items-center justify-center gap-2 py-3 border-2 border-[#00a699] text-[#00a699] rounded hover:bg-[#00a699] hover:text-white transition-colors">
            <MessageCircle className="w-5 h-5" />
            Chat with us
          </button>
          
          <button className="w-full flex items-center justify-center gap-2 py-3 bg-orange-500 text-white rounded hover:bg-orange-600 transition-colors">
            <Mail className="w-5 h-5" />
            Send Email
          </button>
        </div>
      </div>

      {/* Requirement Form */}
      <div className="bg-gradient-to-br from-blue-50 to-teal-50 rounded-lg shadow-md p-6 border border-blue-100">
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          Tell us what you need
        </h3>
        <p className="text-sm text-gray-600 mb-4">
          and we'll help you get quotes
        </p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              I want quotes for
            </label>
            <textarea
              value={requirement}
              onChange={(e) => setRequirement(e.target.value)}
              placeholder="Enter product/service name"
              className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-[#00a699] focus:border-transparent"
              rows={3}
              required
            />
          </div>
          
          <button
            type="submit"
            className="w-full py-3 bg-[#00a699] text-white font-medium rounded hover:bg-[#008c81] transition-colors"
          >
            Submit Requirement
          </button>
          
          <p className="text-xs text-gray-500 text-center">
            I agree to the terms and privacy policy
          </p>
        </form>
      </div>

      {/* Company Stats */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <div className="space-y-3">
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-sm text-gray-600">Years in Business</span>
            <span className="font-bold text-gray-900">{companyData.yearsInBusiness} yrs</span>
          </div>
          <div className="flex justify-between items-center pb-3 border-b">
            <span className="text-sm text-gray-600">Established</span>
            <span className="font-bold text-gray-900">{companyData.established}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-sm text-gray-600">Location</span>
            <span className="font-bold text-gray-900 text-right text-sm">{companyData.location}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactSidebar;
