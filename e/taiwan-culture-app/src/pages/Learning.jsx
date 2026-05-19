import React, { useState } from 'react';
import TopBar from '../components/TopBar';
import { database } from '../data/database';
import { speakText } from '../utils/speech';
import { Volume2, ArrowRight } from 'lucide-react';
import './Learning.css';

export default function Learning() {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [isFlipped, setIsFlipped] = useState(false);

  // Collect all vocab from database for flashcards
  const allVocab = database.foods.flatMap(f => f.vocab);

  const handleNext = () => {
    setIsFlipped(false);
    setTimeout(() => {
      setCurrentCardIndex((prev) => (prev + 1) % allVocab.length);
    }, 200);
  };

  const currentVocab = allVocab[currentCardIndex];
  const progress = ((currentCardIndex + 1) / allVocab.length) * 100;

  return (
    <div className="learning-page bg-primary min-h-screen">
      <TopBar title="Language" />
      
      <div className="px-6 py-8">
        <section className="mb-12">
          <div className="flex justify-between items-end mb-4">
            <h2 className="h2 font-serif">Daily Practice</h2>
            <span className="text-xs tracking-widest text-secondary">{currentCardIndex + 1} / {allVocab.length}</span>
          </div>
          
          <div className="progress-bar-bg mb-8">
            <div className="progress-bar-fill" style={{ width: `${progress}%` }}></div>
          </div>
          
          <div className="flashcard-container mb-8" onClick={() => setIsFlipped(!isFlipped)}>
            <div className={`flashcard ${isFlipped ? 'flipped' : ''}`}>
              <div className="flashcard-front glass-card flex flex-col items-center justify-center p-8 text-center">
                <p className="text-xs tracking-widest text-secondary mb-4 uppercase">Tap to reveal</p>
                <h3 className="text-3xl font-serif text-primary">{currentVocab.en}</h3>
              </div>
              <div className="flashcard-back glass-card flex flex-col items-center justify-center p-8 text-center relative border-accent">
                 <button 
                    className="absolute top-4 right-4 icon-button-light"
                    onClick={(e) => {
                      e.stopPropagation();
                      speakText(currentVocab.zh);
                    }}
                  >
                    <Volume2 size={20} color="var(--text-accent)" />
                  </button>
                <h3 className="text-4xl font-serif text-accent mb-4">{currentVocab.zh}</h3>
                <p className="text-sm tracking-widest text-secondary">{currentVocab.pinyin}</p>
              </div>
            </div>
          </div>

          <div className="flex justify-center">
            <button className="primary-button flex items-center gap-3" onClick={handleNext}>
              <span>Next Word</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </section>

        <section className="scenario-section">
           <h2 className="h2 font-serif mb-6">Dialogue</h2>
           <div className="dialogue-container">
              <div className="dialogue-bubble left">
                <p className="text-sm font-medium mb-1">Hello, what would you like to order?</p>
                <p className="text-accent font-serif">你好，請問要點什麼？</p>
              </div>
              <div className="dialogue-bubble right">
                <p className="text-sm font-medium mb-1">I would like a bubble tea.</p>
                <p className="text-accent font-serif">我要一杯珍珠奶茶。</p>
              </div>
              <div className="flex justify-center mt-6">
                <button className="icon-button-light" onClick={() => speakText("你好，請問要點什麼？ 我要一杯珍珠奶茶。")}>
                  <Volume2 size={24} color="var(--text-primary)" />
                </button>
              </div>
           </div>
        </section>
      </div>
    </div>
  );
}
