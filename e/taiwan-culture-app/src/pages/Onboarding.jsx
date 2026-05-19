import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useStore } from '../store/useStore';
import { ArrowRight } from 'lucide-react';
import './Onboarding.css';

const slides = [
  {
    id: 1,
    title: 'Experience Taiwan',
    subtitle: 'A curated journey through the finest flavors of the island.',
    image: 'https://images.unsplash.com/photo-1558231221-657ab6b6e492?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 2,
    title: 'Culinary Art',
    subtitle: 'Discover 50 exquisite delicacies, from street food to haute cuisine.',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 3,
    title: 'Speak the Language',
    subtitle: 'Immerse yourself completely with authentic pronunciations.',
    image: 'https://images.unsplash.com/photo-1582450871972-ab5ca641643d?q=80&w=800&auto=format&fit=crop'
  }
];

export default function Onboarding() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const navigate = useNavigate();
  const setHasSeenOnboarding = useStore(state => state.setHasSeenOnboarding);

  const handleNext = () => {
    if (currentSlide === slides.length - 1) {
      setHasSeenOnboarding(true);
      navigate('/');
    } else {
      setCurrentSlide(prev => prev + 1);
    }
  };

  return (
    <div className="onboarding-page relative h-full w-full overflow-hidden bg-black" style={{ minHeight: '100vh' }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={currentSlide}
          className="absolute inset-0"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        >
          <motion.img
            src={slides[currentSlide].image}
            alt="Onboarding Background"
            className="w-full h-full object-cover opacity-60"
            initial={{ scale: 1.1 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "easeOut" }}
          />
        </motion.div>
      </AnimatePresence>

      <div className="onboarding-overlay absolute inset-0 flex flex-col justify-end p-8 pb-16">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -30, opacity: 0 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.2, 0.8, 0.2, 1] }}
          >
            <h1 className="text-4xl font-serif text-white mb-4 leading-tight">{slides[currentSlide].title}</h1>
            <p className="text-white/70 font-serif italic text-lg mb-12">{slides[currentSlide].subtitle}</p>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-between items-center w-full">
          <div className="flex gap-3">
            {slides.map((_, index) => (
              <div 
                key={index} 
                className={`slide-indicator ${index === currentSlide ? 'active' : ''}`}
              />
            ))}
          </div>
          
          <button className="flex items-center gap-3 text-white uppercase tracking-widest text-sm hover:text-accent transition-colors" onClick={handleNext}>
            {currentSlide === slides.length - 1 ? 'Begin' : 'Next'}
            <ArrowRight size={20} strokeWidth={1} />
          </button>
        </div>
      </div>
    </div>
  );
}
