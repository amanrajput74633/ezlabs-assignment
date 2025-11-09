import { Film, Video, Briefcase, Sparkles, FileText, Palette, Frame } from 'lucide-react';
import GrainBG from '../assets/GrainBG.svg';

const services = [
  {
    icon: Film,
    title: 'Film Production',
    description: 'Crafting compelling narratives through cinematic excellence and creative storytelling.',
  },
  {
    icon: Video,
    title: 'Documentary Film Production',
    description: 'Bringing real stories to life with authenticity, depth, and powerful visual narratives.',
  },
  {
    icon: Briefcase,
    title: 'Corporate Video Production',
    description: 'Professional videos that elevate your brand and communicate your business message effectively.',
  },
  {
    icon: Sparkles,
    title: 'Animation Video Production',
    description: 'Dynamic animated content that captivates audiences and simplifies complex ideas.',
  },
  {
    icon: FileText,
    title: 'Explainer Video Production',
    description: 'Clear, engaging explainer videos that make your products and services easy to understand.',
  },
  {
    icon: Palette,
    title: 'Branding Services',
    description: 'Building distinctive brand identities that resonate with your audience and stand out.',
  },
  {
    icon: Frame,
    title: 'Art Curation Services',
    description: 'Curating artistic experiences that inspire, provoke thought, and create lasting impressions.',
  },
];

function Services() {
  return (
    <section id="services" className="relative py-20 px-4 overflow-hidden">
      <img
        src={GrainBG}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/80 to-stone-100/80" />
      <div className="relative z-10 max-w-7xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-stone-800">
          Our Services
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-2"
              >
                <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                  <Icon className="w-8 h-8 text-amber-600" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-stone-800">
                  {service.title}
                </h3>
                <p className="text-stone-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Services;
