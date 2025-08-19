'use client';

import { useState, useEffect } from 'react';

export default function VintageTV() {
  const [isOn, setIsOn] = useState(false);
  const [currentVideo, setCurrentVideo] = useState(0);
  const [volume, setVolume] = useState(50);
  
  // Simuler l'effet de "neige" télévisuelle
  const [staticNoise, setStaticNoise] = useState<number[]>([]);
  
  useEffect(() => {
    if (isOn) {
      // Générer du bruit statique aléatoire
      const generateStatic = () => {
        const noise = Array.from({ length: 100 }, () => Math.random());
        setStaticNoise(noise);
      };
      
      generateStatic();
      const interval = setInterval(generateStatic, 100);
      
      return () => clearInterval(interval);
    }
  }, [isOn]);

  const videos = [
    '/videos/14238402_1920_1080_30fps.mp4',
    '/videos/7319404-uhd_4096_2160_25fps.mp4',
    '/videos/7322347-uhd_4096_2160_25fps.mp4'
  ];

  const handlePowerToggle = () => {
    setIsOn(!isOn);
    if (!isOn) {
      setCurrentVideo(0);
    }
  };

  const handleChannelChange = (direction: 'up' | 'down') => {
    if (isOn) {
      if (direction === 'up') {
        setCurrentVideo((prev) => (prev + 1) % videos.length);
      } else {
        setCurrentVideo((prev) => (prev - 1 + videos.length) % videos.length);
      }
    }
  };

  const handleVolumeChange = (direction: 'up' | 'down') => {
    if (direction === 'up') {
      setVolume((prev) => Math.min(100, prev + 10));
    } else {
      setVolume((prev) => Math.max(0, prev - 10));
    }
  };

  // Styles pour la texture de bois réaliste
  const woodTexture = {
    background: `
      radial-gradient(ellipse 800px 400px at 50% 50%, 
        #8B4513 0%, 
        #A0522D 15%, 
        #CD853F 30%, 
        #D2691E 45%, 
        #B8860B 60%, 
        #8B4513 75%, 
        #654321 100%)
    `,
    backgroundImage: `
      linear-gradient(90deg, 
        transparent 0%, 
        rgba(139, 69, 19, 0.3) 10%, 
        transparent 20%, 
        rgba(160, 82, 45, 0.4) 30%, 
        transparent 40%, 
        rgba(205, 133, 63, 0.3) 50%, 
        transparent 60%, 
        rgba(210, 105, 30, 0.4) 70%, 
        transparent 80%, 
        rgba(184, 134, 11, 0.3) 90%, 
        transparent 100%),
      linear-gradient(0deg, 
        transparent 0%, 
        rgba(101, 67, 33, 0.2) 20%, 
        transparent 40%, 
        rgba(139, 69, 19, 0.3) 60%, 
        transparent 80%, 
        rgba(160, 82, 45, 0.2) 100%),
      radial-gradient(ellipse 200px 100px at 20% 30%, 
        rgba(139, 69, 19, 0.6) 0%, 
        transparent 70%),
      radial-gradient(ellipse 150px 80px at 80% 70%, 
        rgba(101, 67, 33, 0.5) 0%, 
        transparent 70%),
      radial-gradient(ellipse 100px 50px at 40% 80%, 
        rgba(160, 82, 45, 0.4) 0%, 
        transparent 70%)
    `,
    boxShadow: `
      inset 0 0 50px rgba(101, 67, 33, 0.3),
      inset 0 0 100px rgba(139, 69, 19, 0.2),
      0 0 20px rgba(0, 0, 0, 0.5)
    `
  };

  const woodGrain = {
    backgroundImage: `
      repeating-linear-gradient(90deg, 
        transparent 0px, 
        rgba(139, 69, 19, 0.1) 1px, 
        transparent 2px, 
        rgba(160, 82, 45, 0.1) 3px, 
        transparent 4px),
      repeating-linear-gradient(0deg, 
        transparent 0px, 
        rgba(101, 67, 33, 0.05) 1px, 
        transparent 2px, 
        rgba(139, 69, 19, 0.05) 3px, 
        transparent 4px)
    `
  };

  return (
    <div className="relative w-full h-screen">
      {/* Télévision Vintage - Plein écran avec vraie texture de bois */}
      <div 
        className="relative w-full h-full shadow-2xl border-4 border-amber-700"
        style={{
          ...woodTexture,
          ...woodGrain
        }}
      >
        
        {/* Antennes "oreilles de lapin" */}
        <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
          <div className="w-2 h-20 bg-gray-400 rounded-full transform rotate-12 origin-bottom shadow-lg"></div>
          <div className="w-2 h-20 bg-gray-400 rounded-full transform -rotate-12 origin-bottom ml-6 shadow-lg"></div>
        </div>

        {/* Cadre principal en bois avec texture */}
        <div 
          className="absolute inset-4 rounded-md border-2 border-amber-600"
          style={{
            background: `
              radial-gradient(ellipse 600px 300px at 50% 50%, 
                #A0522D 0%, 
                #CD853F 20%, 
                #D2691E 40%, 
                #B8860B 60%, 
                #8B4513 80%, 
                #654321 100%)
            `,
            ...woodGrain,
            boxShadow: 'inset 0 0 30px rgba(101, 67, 33, 0.4)'
          }}
        >
          
          {/* Cadre métallique argenté */}
          <div className="absolute inset-4 bg-gradient-to-b from-gray-300 to-gray-400 rounded border border-gray-500 shadow-inner">
            
            {/* Cadre noir autour de l'écran - Espace parfait pour le panneau de contrôle */}
            <div className="absolute inset-4 right-28 bg-black rounded shadow-inner">
              
              {/* Écran de télévision - Redimensionné pour s'adapter à l'espace disponible */}
              <div className="absolute inset-2 bg-gray-900 rounded overflow-hidden">
                {isOn ? (
                  <div className="relative w-full h-full">
                    {/* Vidéo */}
                    <video
                      key={currentVideo}
                      className="w-full h-full object-cover"
                      autoPlay
                      muted
                      loop
                      onEnded={() => handleChannelChange('up')}
                    >
                      <source src={videos[currentVideo]} type="video/mp4" />
                    </video>
                    
                    {/* Overlay pour effet vintage */}
                    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/20 to-black/40"></div>
                    
                    {/* Effet de scanlines */}
                    <div className="absolute inset-0 opacity-30">
                      {Array.from({ length: 100 }).map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-full h-px bg-white/20"
                          style={{ top: `${i * 1}%` }}
                        ></div>
                      ))}
                    </div>
                  </div>
                ) : (
                  /* Écran éteint avec effet de "neige" */
                  <div className="w-full h-full bg-gray-800 relative overflow-hidden">
                    {/* Bruit statique */}
                    <div className="absolute inset-0">
                      {staticNoise.map((noise, i) => (
                        <div
                          key={i}
                          className="absolute w-2 h-2 bg-white"
                          style={{
                            left: `${(i % 20) * 5}%`,
                            top: `${Math.floor(i / 20) * 5}%`,
                            opacity: noise * 0.8
                          }}
                        ></div>
                      ))}
                    </div>
                    
                    {/* Lignes horizontales caractéristiques */}
                    <div className="absolute inset-0">
                      {Array.from({ length: 15 }).map((_, i) => (
                        <div
                          key={i}
                          className="absolute w-full h-1 bg-white/40"
                          style={{ top: `${15 + i * 5}%` }}
                        ></div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Panneau de contrôle droit - Parfaitement centré dans l'espace réservé */}
        <div 
          className="absolute right-6 top-8 bottom-8 w-20 rounded-lg border-2 border-amber-600 flex flex-col items-center justify-between py-4"
          style={{
            background: `
              linear-gradient(135deg, 
                #8B4513 0%, 
                #A0522D 25%, 
                #CD853F 50%, 
                #D2691E 75%, 
                #8B4513 100%)
            `,
            ...woodGrain,
            boxShadow: 'inset 0 0 20px rgba(101, 67, 33, 0.5), 0 0 10px rgba(0, 0, 0, 0.3)'
          }}
        >
          
          {/* Boutons d'alimentation et contrôles principaux (en haut) */}
          <div className="flex flex-col items-center gap-3">
            {/* Bouton d'alimentation */}
            <button
              onClick={handlePowerToggle}
              className={`w-8 h-8 rounded-full border-2 transition-all duration-300 shadow-lg ${
                isOn 
                  ? 'bg-green-500 border-green-600 shadow-lg shadow-green-500/50' 
                  : 'bg-red-500 border-red-600'
              }`}
            >
              <div className={`w-3 h-3 mx-auto mt-1 ${
                isOn ? 'text-green-800' : 'text-red-800'
              }`}>
                {isOn ? '●' : '○'}
              </div>
            </button>

            {/* Contrôles de chaîne et volume */}
            <div className="flex flex-col items-center gap-2">
              <div className="text-xs text-white font-bold">CH</div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleChannelChange('down')}
                  className="w-6 h-6 bg-blue-600 rounded-full border-2 border-blue-700 shadow-lg hover:bg-blue-500 transition-colors"
                >
                  <div className="text-white text-xs font-bold">-</div>
                </button>
                <div className="text-xs text-white bg-gray-800 px-2 py-1 rounded min-w-[1.5rem] text-center">
                  {isOn ? currentVideo + 1 : '--'}
                </div>
                <button
                  onClick={() => handleChannelChange('up')}
                  className="w-6 h-6 bg-blue-600 rounded-full border-2 border-blue-700 shadow-lg hover:bg-blue-500 transition-colors"
                >
                  <div className="text-white text-xs font-bold">+</div>
                </button>
              </div>
            </div>

            <div className="flex flex-col items-center gap-2">
              <div className="text-xs text-white font-bold">VOL</div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => handleVolumeChange('down')}
                  className="w-6 h-6 bg-green-600 rounded-full border-2 border-green-700 shadow-lg hover:bg-green-500 transition-colors"
                >
                  <div className="text-white text-xs font-bold">-</div>
                </button>
                <div className="text-xs text-white bg-gray-800 px-2 py-1 rounded min-w-[1.5rem] text-center">
                  {volume}
                </div>
                <button
                  onClick={() => handleVolumeChange('up')}
                  className="w-6 h-6 bg-green-600 rounded-full border-2 border-green-700 shadow-lg hover:bg-green-500 transition-colors"
                >
                  <div className="text-white text-xs font-bold">+</div>
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Marque de la télévision */}
        <div className="absolute bottom-3 left-1/2 transform -translate-x-1/2 text-lg text-amber-200 font-semibold drop-shadow-lg">
          DAHOMEY.TV
        </div>
      </div>
    </div>
  );
}
