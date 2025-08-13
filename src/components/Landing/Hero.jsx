import React from 'react';

const Hero = () => {
  return (
    <section className="relative min-h-screen bg-black text-white flex flex-col items-center justify-center px-6 py-64">
      {/* Main Heading */}
      <div className="text-center max-w-4xl mx-auto mb-12">
        <h1 className="text-4xl md:text-6xl font-semibold mb-6 leading-tight">
          Bilet satmanın en{' '}
          <span className="text-red-600">kolay</span>{' '}
          yolu
        </h1>
        
        {/* Subtitle */}
        <p className="text-gray-400 text-lg md:text-xl font-light leading-relaxed">
          Yeni nesil organizasyon SaaS platformumuzu keşfedin
        </p>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 mb-24">
        <button className="bg-red-600 hover:bg-red-700 text-white font-semibold px-8 py-4 rounded-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-red-600/25">
          Ön Görüşme
        </button>
        <button className="bg-black hover:bg-[#1a1a1a] text-gray-300 hover:text-white font-semibold px-8 py-4 rounded-lg border-2 border-gray-600 hover:border-gray-500 transition-all duration-300 transform hover:scale-105">
          Özellikleri Keşfedin
        </button>
      </div>

      {/* Hero Image Container */}
      <div className="relative w-full max-w-7xl mx-auto">
        {/* Image Container with Gradient Border */}
        <div className="relative overflow-hidden rounded-2xl">
          {/* Gradient Border Container */}
          <div className="absolute inset-0 rounded-2xl overflow-hidden">
            {/* Top Border - Single thick layer, no effects */}
            <div className="absolute top-0 left-0 right-0 h-3 bg-red-600"></div>
            
            {/* Left Border - Gradient thickness */}
            <div className="absolute top-0 bottom-0 left-0 w-1 bg-gradient-to-b from-red-600 via-red-600/60 to-red-600/20"></div>
            <div className="absolute top-4 bottom-4 left-1 w-1 bg-gradient-to-b from-red-600/80 via-red-600/40 to-red-600/10"></div>
            <div className="absolute top-8 bottom-8 left-2 w-1 bg-gradient-to-b from-red-600/60 via-red-600/20 to-transparent"></div>
            
            {/* Right Border - Gradient thickness */}
            <div className="absolute top-0 bottom-0 right-0 w-1 bg-gradient-to-b from-red-600 via-red-600/60 to-red-600/20"></div>
            <div className="absolute top-4 bottom-4 right-1 w-1 bg-gradient-to-b from-red-600/80 via-red-600/40 to-red-600/10"></div>
            <div className="absolute top-8 bottom-8 right-2 w-1 bg-gradient-to-b from-red-600/60 via-red-600/20 to-transparent"></div>
            
            {/* Bottom Border - Thinnest */}
            <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-red-600/30 to-transparent"></div>
          </div>
          
          {/* Main Image Area - Larger and higher z-index */}
          <div className="relative bg-gradient-to-br from-[#1a1a1a] via-[#1a1a1a] to-[#1a1a1a] aspect-video rounded-2xl overflow-hidden m-0.5 mt-0.5 mb-1 z-10">
            {/* Placeholder Content */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-center">
                <div className="w-24 h-24 mx-auto mb-4 bg-red-600/20 rounded-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-gray-400 text-lg">Platform Resmi</p>
              </div>
            </div>
            
            {/* Subtle Grid Pattern */}
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-red-600/5 to-transparent"></div>
          </div>
        </div>
        
        {/* Additional Glow Effect */}
        <div className="absolute inset-0 bg-red-600/10 blur-3xl -z-10 scale-110"></div>
      </div>
      
      {/* Fade to Next Section - Applied to entire page area */}
      <div className="absolute bottom-0 left-0 right-0 h-96 bg-gradient-to-t from-black to-transparent pointer-events-none z-10"></div>
    </section>
  );
};

export default Hero;