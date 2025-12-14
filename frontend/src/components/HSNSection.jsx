import React from 'react';
import { Package } from 'lucide-react';

const HSNSection = () => {
  return (
    <section className="py-8 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Deals in HSN Code</h2>
        
        <div className="bg-gradient-to-r from-blue-50 to-teal-50 rounded-lg p-6 border border-blue-100">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-[#00a699] bg-opacity-10 rounded-lg">
              <Package className="w-8 h-8 text-[#00a699]" />
            </div>
            <div className="flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <div className="text-sm font-medium text-gray-600 mb-1">HSN Code</div>
                  <div className="text-2xl font-bold text-gray-900">7616</div>
                </div>
                <div>
                  <div className="text-sm font-medium text-gray-600 mb-1">HSN Description</div>
                  <div className="text-lg font-semibold text-gray-900">
                    Other articles of aluminium
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-600 mt-4">
                This HSN code covers various articles made of aluminium, including anodized and powder-coated aluminium products.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HSNSection;
