/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Github, Info } from 'lucide-react';
// @ts-ignore
import FOG from 'vanta/dist/vanta.fog.min';
import * as THREE from 'three';

const VERSION = "v4.4";
const SPLASHES = [
  "erahs htiw sdneirf",
  "i love vaping on vapor",
  "high score, low gpa",
  "i put the fun in dysfunctional",
  "now without fewer bugs",
  "bring your own snacks",
  "it just works",
  "why did the road cross the chicken?",
  "vapor v4 > vapor v3",
  "splash responsibly",
  "SHUT THE FRONT DOOR",
  "VAPOR costs money to run",
  "TURN OFF THE ADS BRO",
  "w vapor ❤️🩹",
  "w speed ❤️🩹",
  "What's brown and sticky? A stick.",
  "lights peed",
  "67 677 767 767767 677777",
  "\"im 12\"",
  "v5 is releasing yesterday",
  "aw, you don't have 4000 games?",
  "the f students are inventors",
  "best game site oat",
];

export default function App() {
  const [isRevealed, setIsRevealed] = useState(false);
  const [time, setTime] = useState(new Date());
  const [is24Hour, setIs24Hour] = useState(false);
  const [splashText, setSplashText] = useState("");
  const vantaRef = useRef<HTMLDivElement>(null);
  const vantaEffect = useRef<any>(null);

  const [isFlipped, setIsFlipped] = useState(false);

  useEffect(() => {
    // Initial reveal delay
    const timer = setTimeout(() => setIsRevealed(true), 500);
    
    // Clock interval
    const clockInterval = setInterval(() => setTime(new Date()), 1000);

    // Random splash
    setSplashText(SPLASHES[Math.floor(Math.random() * SPLASHES.length)]);

    return () => {
      clearTimeout(timer);
      clearInterval(clockInterval);
    };
  }, []);

  useEffect(() => {
    if (isRevealed && vantaRef.current && !vantaEffect.current) {
      vantaEffect.current = FOG({
        el: vantaRef.current,
        THREE: THREE,
        mouseControls: true,
        touchControls: true,
        gyroControls: false,
        minHeight: 200.00,
        minWidth: 200.00,
        highlightColor: 0xff00ff,
        midtoneColor: 0xff00ff,
        lowlightColor: 0x050505,
        baseColor: 0x1a1a1a,
        blurFactor: 0.8,
        speed: 2.0,
        zoom: 0.3
      });
    }
    return () => {
      if (vantaEffect.current) vantaEffect.current.destroy();
    };
  }, [isRevealed]);

  const formatTime = () => {
    const hours = time.getHours();
    const minutes = time.getMinutes().toString().padStart(2, '0');
    const seconds = time.getSeconds().toString().padStart(2, '0');
    
    if (is24Hour) {
      return `${hours.toString().padStart(2, '0')}:${minutes}:${seconds}`;
    } else {
      const ampm = hours >= 12 ? 'PM' : 'AM';
      const displayHours = hours % 12 || 12;
      return `${displayHours.toString().padStart(2, '0')}:${minutes}:${seconds} ${ampm}`;
    }
  };

  const timeStr = formatTime();
  const timeParts = timeStr.split(':');
  const lastPart = timeParts[2].split(' ');
  const seconds = lastPart[0];
  const ampm = lastPart[1] || '';

  // Function to split splash text while keeping HTML tags intact
  const getSplashWords = (text: string) => {
    // This regex splits by space but ignores spaces inside tags
    return text.split(/\s+(?![^<]*>)/g).filter(w => w.length > 0);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden bg-[#050505] font-sans selection:bg-magenta-500 selection:text-white">
      {/* Vanta Background */}
      <div 
        ref={vantaRef} 
        className={`absolute inset-0 z-0 transition-opacity duration-1000 ${isRevealed ? 'opacity-100' : 'opacity-0'}`}
      />
      
      {/* Overlay */}
      <div className="absolute inset-0 z-1 bg-black/40 pointer-events-none" />

      {/* Initial Black Screen */}
      <AnimatePresence>
        {!isRevealed && (
          <motion.div 
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="absolute inset-0 z-[100] bg-black"
          />
        )}
      </AnimatePresence>

      {/* Header Info */}
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute top-8 left-0 w-full z-50 flex justify-center items-center gap-4 text-white/80 text-xl md:text-2xl font-light"
      >
        <button 
          onClick={() => setIs24Hour(!is24Hour)}
          className="cursor-pointer hover:text-white transition-colors tabular-nums"
        >
          {timeParts[0]}:{timeParts[1]}
          <span className="opacity-50">:{seconds}</span>
          {ampm && ` ${ampm}`}
        </button>
        <div className="w-px h-5 bg-white/20" />
        <span>
          {time.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })}
        </span>
      </motion.div>

      {/* Main Content */}
      <div className="absolute inset-0 flex flex-col items-center justify-center z-10">
        <div className="flex items-center">
          <h1 className="flex items-center text-6xl md:text-9xl font-black tracking-tighter">
            <motion.span 
              className="vapor-text flex cursor-default"
              animate={{ rotateY: isFlipped ? 180 : 0 }}
              transition={{ duration: 0.6, ease: "easeInOut" }}
              onMouseEnter={() => setIsFlipped(true)}
              onMouseLeave={() => setIsFlipped(false)}
              style={{ perspective: 1000, transformStyle: 'preserve-3d' }}
            >
              {["V", "A", "P", "O", "R"].map((char, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isRevealed ? { opacity: 1 - (i * 0.15), scale: 1 } : {}}
                  transition={{ delay: 0.5 + (i * 0.1), duration: 0.5 }}
                  className="inline-block"
                  style={{ 
                    opacity: char === 'V' ? 0.2 : char === 'A' ? 0.4 : char === 'P' ? 0.6 : char === 'O' ? 0.8 : 1,
                    backfaceVisibility: 'hidden'
                  }}
                >
                  {char}
                </motion.span>
              ))}
            </motion.span>
            <motion.span 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isRevealed ? { opacity: 0.7, scale: 1 } : {}}
              transition={{ delay: 1.2, duration: 0.6 }}
              className="ml-4 md:ml-8 text-white/70 text-4xl md:text-6xl font-medium tracking-tight"
            >
              v4
            </motion.span>
          </h1>
        </div>

        {/* Random Splash Text */}
        <div className="mt-8 h-8 flex justify-center">
          {isRevealed && (
            <div className="flex flex-wrap justify-center gap-x-2">
              {getSplashWords(splashText).map((word, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.5 + (i * 0.1), duration: 0.35 }}
                  className="text-white/80 text-xl md:text-2xl font-light"
                  dangerouslySetInnerHTML={{ __html: word }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Footer Info */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={isRevealed ? { opacity: 1, y: 0 } : {}}
        transition={{ delay: 0.8, duration: 0.5 }}
        className="absolute bottom-8 left-0 w-full z-50 flex flex-col items-center gap-4"
      >
        <div className="flex flex-col items-center gap-1">
          <div className="relative group">
            <span 
              onClick={() => window.open('https://wayfarerorthodox.com/vmdepzmk?kqzm=26&refer=https%3A%2F%2Fwww.vpr.lol%2F&kw=%5B%22vapor%22%2C%22v4%22%5D&key=7a6bdeb39d57f68d9f9be33a4a405aa8&scrWidth=1366&scrHeight=768&tz=-4&ship=1&v=26.3.5226&sub3=invoke_layer&res=14.287&dev=r', '_blank')} 
              className="text-white/60 text-lg md:text-xl font-light underline cursor-pointer hover:text-white transition-colors"
            >
              Vortex
            </span>
            <div className="footer-tooltip">Visit Vortex</div>
          </div>
        </div>

        <div className="flex items-center gap-4 text-white/80 text-xl md:text-2xl font-light">
          <div className="relative group cursor-pointer hover:text-white transition-colors">
            <span onClick={() => window.open('/asset/changelog.txt', '_blank')}>{VERSION}</span>
            <div className="footer-tooltip">Click to open changelog</div>
          </div>
          
          <div className="w-px h-5 bg-white/20" />
          
          <div className="relative group cursor-pointer hover:text-white transition-colors flex items-center gap-2">
            <MessageCircle className="w-6 h-6" />
            <span onClick={() => window.open('https://discord.gg/cD926JG5Re', '_blank')}>Discord</span>
            <div className="footer-tooltip">Join the Discord for updates!</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
