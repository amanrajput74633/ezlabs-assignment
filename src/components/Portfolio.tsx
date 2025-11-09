import React from 'react';
import Frame31 from '../assets/images/Frame 31.webp';
import Frame32_1 from '../assets/images/Frame 32 (1).webp';
import Frame32 from '../assets/images/Frame 32.webp';
import brush from '../assets/images/Vector 5.png';

const Portfolio = () => {
  const portfolioItems = [
    {
      id: 0,
      title: "Film Production",
      image: Frame31
    },
    {
      id: 1,
      title: "Branding",
      image: Frame32_1
    },
    {
      id: 2,
      title: "Art Curation",
      image: Frame32
    }
  ];

  return (
    <section id="portfolio" className="min-h-screen w-full gradient-bg py-12 lg:py-20 relative">
      <div className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8">
        
       
        <div className="w-full flex flex-col justify-center items-center mb-12 lg:mb-20 fade-in-up">
          <h2 className="text-2xl sm:text-3xl lg:text-4xl xl:text-5xl text-[#0b2040] font-serif text-center mb-4">
            The storyboard reveals the breadth of our craft.
          </h2>
          
          
        </div>
        <div className="absolute top-8 left-1/2 transform -translate-x-1/2 z-20">
          <img
          src={brush}
          alt="Varnan Films Logo"
          className="h-15 md:h-19 w-auto"
          />
          </div>
       
        <div className="flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-12 mb-12">
          {portfolioItems.map((item, index) => (
            <div 
              key={item.id} 
              className="relative fade-in-up"
              style={{
                transform: `rotate(${index === 0 ? '-3deg' : index === 1 ? '2deg' : '-2deg'})`,
                animationDelay: `${index * 0.2}s`
              }}
            >
             
              <div className="absolute -top-3 -left-3 z-10">
                <div className="w-12 h-6 bg-yellow-100 opacity-80 rounded-sm" style={{ transform: 'rotate(-45deg)' }}></div>
              </div>
              
              
              <div className="relative bg-white p-2 rounded-lg shadow-2xl hover-lift transition-transform duration-300 hover:scale-105">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-48 sm:w-64 lg:w-80 h-auto rounded object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[#0b2040]/90 to-transparent p-4 rounded-b-lg">
                  <h3 className="text-white text-xl lg:text-2xl font-serif text-center">
                    {item.title}
                  </h3>
                </div>
              </div>
            </div>
          ))}
        </div>

        
        <div className="w-full h-24 bg-gradient-to-b from-transparent to-[#F15D2B]/10 relative overflow-hidden">
          <div className="absolute inset-0 opacity-20" style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='100' height='100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M50 0 L60 20 L80 20 L65 35 L75 55 L50 45 L25 55 L35 35 L20 20 L40 20 Z' fill='%23F15D2B'/%3E%3C/svg%3E")`,
            backgroundSize: '100px 100px',
          }}></div>
        </div>

      </div>
    </section>
  );
};

export default Portfolio;