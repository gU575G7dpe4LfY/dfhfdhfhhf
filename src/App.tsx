import React, { useEffect, useRef } from 'react';
import { VideoBackground } from './components/VideoBackground';
import { MatrixText } from './components/MatrixText';
import { EntryScreen } from './components/EntryScreen';
import { ServicesPage } from './components/ServicesPage';

function App() {
  const appRef = useRef<HTMLDivElement>(null);
  const [showEntry, setShowEntry] = React.useState(true);
  const [isTransitioning, setIsTransitioning] = React.useState(false);
  const [showServices, setShowServices] = React.useState(false);
  const [isTransitioningToServices, setIsTransitioningToServices] = React.useState(false);
  const [matrixTransition, setMatrixTransition] = React.useState(false);
  const [scanlineActive, setScanlineActive] = React.useState(false);
  const [glitchOverlay, setGlitchOverlay] = React.useState(false);

  useEffect(() => {
    // Activation optimisée du son
    const enableAudio = async () => {
      try {
        const AudioContext = window.AudioContext || (window as any).webkitAudioContext;
        if (AudioContext) {
          const audioContext = new AudioContext();
          if (audioContext.state === 'suspended') {
            await audioContext.resume();
          }
        }
      } catch (error) {
        console.log('Audio setup:', error);
      }
    };

    enableAudio();
  }, []);

  const handleEnter = () => {
    setIsTransitioning(true);
    // Transition optimisée
    setTimeout(() => {
      setShowEntry(false);
      setIsTransitioning(false);
    }, 800);
  };

  const handleServicesClick = () => {
    // Démarrer la séquence de transition Matrix
    setIsTransitioningToServices(true);
    setMatrixTransition(true);
    
    // Phase 1: Effet de glitch initial
    setTimeout(() => {
      setGlitchOverlay(true);
    }, 100);
    
    // Phase 2: Activation des scanlines
    setTimeout(() => {
      setScanlineActive(true);
    }, 300);
    
    // Phase 3: Transition finale vers la page services
    setTimeout(() => {
      setShowServices(true);
      setIsTransitioningToServices(false);
      setMatrixTransition(false);
      setScanlineActive(false);
      setGlitchOverlay(false);
    }, 1500);
  };

  const handleBackToMain = () => {
    setIsTransitioningToServices(true);
    setTimeout(() => {
      setShowServices(false);
      setIsTransitioningToServices(false);
    }, 800);
  };

  const videoUrl = "/TikDownloader.io_7294631664083275013_hd.mp4";

  if (showEntry) {
    return (
      <>
        <EntryScreen onEnter={handleEnter} />
        {/* Transition overlay optimisée */}
        <div className={`
          fixed inset-0 z-40 pointer-events-none
          transition-all duration-800 ease-out
          ${isTransitioning 
            ? 'bg-gradient-to-b from-green-400/10 via-black to-green-400/10 opacity-0 scale-105' 
            : 'bg-black opacity-100 scale-100'}
        `} />
      </>
    );
  }

  if (showServices) {
    return (
      <>
        <ServicesPage onBack={handleBackToMain} />
        <div className={`
          fixed inset-0 z-40 pointer-events-none
          transition-all duration-800 ease-out
          ${isTransitioningToServices 
            ? 'bg-gradient-to-r from-green-400/20 via-black to-green-400/20 opacity-0' 
            : 'bg-transparent opacity-100'}
        `} />
      </>
    );
  }

  return (
    <div 
      ref={appRef}
      className={`
        min-h-screen bg-black overflow-hidden relative antialiased professional-shadow gpu-accelerated
        transition-all duration-800 ease-out
        ${isTransitioning ? 'opacity-0 scale-98' : 'opacity-100 scale-100'}
        ${matrixTransition ? 'filter blur-sm brightness-150 contrast-200' : ''}
      `}
    >
      <VideoBackground videoUrl={videoUrl} />
      
      {/* Overlay optimisé pour le contraste */}
      <div className="absolute inset-0 bg-gradient-to-br from-black/20 via-transparent to-black/30 pointer-events-none z-5" />
      
      {/* Overlay de transition Matrix */}
      {matrixTransition && (
        <>
          {/* Pluie de code Matrix intensive */}
          <div className="absolute inset-0 pointer-events-none z-40">
            {[...Array(50)].map((_, i) => (
              <div
                key={i}
                className="absolute text-green-400 font-mono font-bold animate-matrix-rain"
                style={{
                  left: `${Math.random() * 100}%`,
                  fontSize: `${12 + Math.random() * 8}px`,
                  animationDelay: `${Math.random() * 0.5}s`,
                  animationDuration: `${0.8 + Math.random() * 0.4}s`,
                  textShadow: '0 0 10px #00FF41, 0 0 20px #00FF41, 0 0 30px #00FF41'
                }}
              >
                {['0', '1', 'X', '#', '█', '▓', '▒', '░', 'MATRIX', 'HACK', 'CODE'][Math.floor(Math.random() * 11)]}
              </div>
            ))}
          </div>
          
          {/* Effet de glitch overlay */}
          {glitchOverlay && (
            <div className="absolute inset-0 pointer-events-none z-45">
              <div className="absolute inset-0 bg-gradient-to-r from-green-400/20 via-transparent to-green-400/20 animate-hack-glitch-intense" />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-green-400/10 to-transparent animate-matrix-glitch-smooth" />
              
              {/* Lignes de glitch horizontales */}
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-full bg-green-400/30 animate-hack-glitch-smooth"
                  style={{
                    height: `${2 + Math.random() * 4}px`,
                    top: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.05}s`,
                    filter: 'blur(1px)'
                  }}
                />
              ))}
            </div>
          )}
          
          {/* Scanlines multiples */}
          {scanlineActive && (
            <div className="absolute inset-0 pointer-events-none z-50">
              {[...Array(5)].map((_, i) => (
                <div
                  key={i}
                  className="absolute w-full bg-gradient-to-r from-transparent via-green-400 to-transparent animate-scan-transition"
                  style={{
                    height: `${1 + i}px`,
                    animationDelay: `${i * 0.1}s`,
                    animationDuration: '0.6s',
                    opacity: 1 - (i * 0.15),
                    filter: `blur(${i * 0.5}px)`,
                    boxShadow: `0 0 ${10 + i * 5}px #00FF41`
                  }}
                />
              ))}
              
              {/* Scanlines verticales */}
              {[...Array(3)].map((_, i) => (
                <div
                  key={`v-${i}`}
                  className="absolute h-full bg-gradient-to-b from-transparent via-green-400/60 to-transparent"
                  style={{
                    width: '2px',
                    left: `${20 + i * 30}%`,
                    animationDelay: `${0.2 + i * 0.1}s`,
                    animation: 'scan-transition 0.8s ease-out',
                    transform: 'rotate(90deg)',
                    transformOrigin: 'center',
                    filter: 'blur(1px)',
                    boxShadow: '0 0 15px #00FF41'
                  }}
                />
              ))}
            </div>
          )}
          
          {/* Effet de dissolution Matrix */}
          <div className="absolute inset-0 pointer-events-none z-35">
            <div className="absolute inset-0 bg-gradient-radial from-green-400/10 via-transparent to-green-400/5 animate-matrix-dissolve" />
            
            {/* Particules d'énergie Matrix */}
            {[...Array(25)].map((_, i) => (
              <div
                key={i}
                className="absolute bg-green-400 rounded-full animate-energy-particles"
                style={{
                  width: `${2 + Math.random() * 4}px`,
                  height: `${2 + Math.random() * 4}px`,
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 0.5}s`,
                  animationDuration: `${1 + Math.random() * 0.5}s`,
                  boxShadow: '0 0 10px #00FF41, 0 0 20px #00FF41',
                  filter: 'blur(0.5px)'
                }}
              />
            ))}
          </div>
          
          {/* Effet de distorsion temporelle */}
          <div className="absolute inset-0 pointer-events-none z-30">
            <div className="absolute inset-0 bg-gradient-to-br from-green-400/5 via-black/20 to-green-400/5 
                           animate-matrix-pulse" 
                 style={{
                   filter: 'blur(2px)',
                   mixBlendMode: 'screen'
                 }} />
          </div>
        </>
      )}
      
      {/* Particules Matrix réduites */}
      <div className={`absolute inset-0 pointer-events-none z-5 transition-opacity duration-500 ${matrixTransition ? 'opacity-0' : 'opacity-100'}`}>
        {[...Array(4)].map((_, i) => (
          <div
            key={i}
            className="absolute text-green-400/60 font-mono text-sm animate-matrix-rain"
            style={{
              left: `${Math.random() * 100}%`,
              animationDelay: `${Math.random() * 4}s`,
              animationDuration: `${4 + Math.random() * 2}s`
            }}
          >
            {['0', '1', 'X', '#'][Math.floor(Math.random() * 4)]}
          </div>
        ))}
      </div>
      
      <div className={`absolute inset-0 flex items-center justify-center z-10 p-4 gpu-accelerated transition-all duration-500 ${matrixTransition ? 'opacity-0 scale-110' : 'opacity-100 scale-100'}`}>
        <MatrixText />
      </div>
      
      {/* Bouton Matrix avancé pour la boutique */}
      <div className={`absolute bottom-1/3 left-1/2 transform -translate-x-1/2 z-30 transition-all duration-500 ${matrixTransition ? 'opacity-0 scale-90 blur-sm' : 'opacity-100 scale-100'}`}>
        <button 
          onClick={handleServicesClick}
          disabled={isTransitioningToServices}
          className="group relative px-8 py-4 bg-black/90 backdrop-blur-md
                    border-2 border-green-400/60 rounded-xl overflow-hidden
                    text-green-400 font-mono font-bold text-lg tracking-[0.2em]
                    transition-all duration-500 ease-out
                    hover:text-white hover:scale-110 hover:border-green-400
                    active:scale-105 transform-gpu cursor-pointer
                    shadow-2xl hover:shadow-green-400/40
                    disabled:opacity-50 disabled:cursor-not-allowed"
          style={{
            textShadow: '0 0 15px #00FF41, 0 0 30px #00FF41, 0 0 45px #00FF41'
          }}
        >
          {/* Fond Matrix animé */}
          <div className="absolute inset-0 bg-gradient-to-br from-green-400/10 via-transparent to-green-400/10 
                         opacity-0 group-hover:opacity-100 transition-all duration-500" />
          
          {/* Lignes de scan multiples */}
          <div className="absolute inset-0 pointer-events-none overflow-hidden">
            <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-green-400/80 to-transparent
                           -top-2 group-hover:animate-pulse transition-all duration-300" />
            <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-green-400/60 to-transparent
                           top-1/2 opacity-0 group-hover:opacity-100 transition-all duration-500" />
            <div className="absolute w-full h-0.5 bg-gradient-to-r from-transparent via-green-400/80 to-transparent
                           -bottom-2 group-hover:animate-pulse transition-all duration-300" />
          </div>
          
          {/* Effet de glitch sur les bords */}
          <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-green-400 via-white to-green-400 animate-pulse" />
            <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-green-400 via-white to-green-400 animate-pulse" />
            <div className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-green-400 via-white to-green-400 animate-pulse" />
            <div className="absolute top-0 right-0 w-px h-full bg-gradient-to-b from-green-400 via-white to-green-400 animate-pulse" />
          </div>
          
          {/* Particules Matrix avancées */}
          <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-500">
            {[...Array(12)].map((_, i) => (
              <div
                key={i}
                className="absolute w-1 h-1 bg-green-400 rounded-full animate-energy-particles"
                style={{
                  left: `${5 + Math.random() * 90}%`,
                  top: `${5 + Math.random() * 90}%`,
                  animationDelay: `${i * 0.1}s`,
                  animationDuration: `${1 + Math.random()}s`,
                  boxShadow: '0 0 10px #00FF41, 0 0 20px #00FF41'
                }}
              />
            ))}
          </div>
          
          {/* Code Matrix en arrière-plan */}
          <div className="absolute inset-0 pointer-events-none opacity-0 group-hover:opacity-20 transition-opacity duration-700">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="absolute text-green-400/60 font-mono text-xs animate-matrix-rain"
                style={{
                  left: `${Math.random() * 100}%`,
                  animationDelay: `${Math.random() * 2}s`,
                  animationDuration: `${2 + Math.random()}s`
                }}
              >
                {['0', '1', 'X', '#', '█', '▓'][Math.floor(Math.random() * 6)]}
              </div>
            ))}
          </div>
          
          {/* Aura externe */}
          <div className="absolute -inset-4 bg-gradient-radial from-green-400/20 via-green-400/5 to-transparent 
                         opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-xl" />
          
          {/* Texte principal avec effet de glitch */}
          <span className="relative z-20 transition-all duration-500 group-hover:text-white group-hover:animate-hack-glitch-smooth
                          drop-shadow-lg">
            Vues, Followers HQ au meilleur prix du marché
          </span>
          
          {/* Effet de surbrillance au clic */}
          <div className="absolute inset-0 bg-white/10 opacity-0 group-active:opacity-100 transition-opacity duration-150" />
        </button>
      </div>
      
      {/* Texte Arasaka optimisé */}
      <div className={`absolute bottom-8 right-8 select-none z-20 transition-all duration-500 ${matrixTransition ? 'opacity-0' : 'opacity-100'}`}>
        <div className="relative will-change-transform">
          {/* Texte principal optimisé */}
          <div className="relative z-10">
            <p className="relative text-base md:text-lg bg-black/30 backdrop-blur-sm rounded px-2 py-1
                           border border-green-400/30
                           font-bold font-mono text-white
                           tracking-[0.2em] transition-all duration-200 ease-out
                           will-change-transform"
               style={{
                 textShadow: '0 0 8px #00FF41, 0 0 16px #00FF41'
               }}>
              To the Arasaka tower.
            </p>
          </div>
        </div>
      </div>
      
      {/* Indicateur optimisé */}
      <div className={`absolute bottom-4 left-4 z-20 opacity-70 hover:opacity-100 transition-all duration-500 ${matrixTransition ? 'opacity-0' : ''}`}>
        <div className="text-green-400 text-xs font-mono tracking-wider">
          matrix site v0.3 beta
        </div>
      </div>
    </div>
  );
}

export default App;