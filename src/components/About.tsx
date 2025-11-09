import { Heart, Eye, Lightbulb } from 'lucide-react';
import GrainBG from '../assets/GrainBG.svg';

function About() {
  return (
    <section id="about" className="relative py-20 px-4 overflow-hidden">
      <img
        src={GrainBG}
        alt="background"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-amber-50/80 to-orange-50/80" />
      <div className="relative z-10 max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-16 text-stone-800">
          Our Story
        </h2>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <img
              src="https://images.pexels.com/photos/7991579/pexels-photo-7991579.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Varnan Films"
              className="rounded-2xl shadow-2xl w-full h-96 object-cover"
            />
          </div>

          <div className="space-y-6">
            <p className="text-2xl text-stone-700 leading-relaxed font-serif">
            Whether you have an idea, a question, or simply want to explore how we can work together, we’re just a message away.
Let’s catch up over coffee.
Great stories always begin with a good conversation
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-8 h-8 text-amber-600" />
            </div>
            <h4 className="text-xl font-bold mb-4 text-stone-800">Authenticity</h4>
            <p className="text-stone-600">
              We craft genuine stories that resonate deeply with audiences and create lasting emotional connections.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Eye className="w-8 h-8 text-amber-600" />
            </div>
            <h4 className="text-xl font-bold mb-4 text-stone-800">Vision</h4>
            <p className="text-stone-600">
              Our creative vision transforms concepts into compelling visual narratives that captivate and inspire.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
            <div className="bg-amber-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6">
              <Lightbulb className="w-8 h-8 text-amber-600" />
            </div>
            <h4 className="text-xl font-bold mb-4 text-stone-800">Creativity</h4>
            <p className="text-stone-600">
              Innovation and originality drive everything we do, ensuring your story stands out in a crowded world.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
