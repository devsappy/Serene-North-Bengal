"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

function ScrollAnimation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const frameCount = 299;

  const currentFrame = (index: number) => (
    `/Homepage animation/ezgif-frame-${index.toString().padStart(3, '0')}.jpg`
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const context = canvas.getContext('2d');
    if (!context) return;

    const images: HTMLImageElement[] = [];

    // Helper to draw image using object-cover style filling
    const drawImageProp = (img: HTMLImageElement) => {
      if(!img || !img.complete) return;
      if (canvas.width !== window.innerWidth || canvas.height !== window.innerHeight) {
         canvas.width = window.innerWidth;
         canvas.height = window.innerHeight;
      }
      const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
      const x = (canvas.width / 2) - (img.width / 2) * scale;
      const y = (canvas.height / 2) - (img.height / 2) * scale;
      context.drawImage(img, x, y, img.width * scale, img.height * scale);
    };

    // Load first frame manually immediately
    const img = new window.Image();
    img.src = currentFrame(1);
    img.onload = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      drawImageProp(img);
    };

    for (let i = 1; i <= frameCount; i++) {
       const im = new window.Image();
       im.src = currentFrame(i);
       images.push(im);
    }

    const handleScroll = () => {
      const rect = section.getBoundingClientRect();
      const sectionTop = rect.top;
      const sectionHeight = rect.height;
      
      const maxScroll = sectionHeight - window.innerHeight;
      let scrollProgress = -sectionTop / maxScroll;
      
      scrollProgress = Math.max(0, Math.min(1, scrollProgress));

      const frameIndex = Math.floor(scrollProgress * (frameCount - 1));

      requestAnimationFrame(() => {
        if (images[frameIndex]) {
          drawImageProp(images[frameIndex]);
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section ref={sectionRef} className="relative w-full bg-black h-[400vh]">
      <div className="sticky top-0 h-screen w-full flex items-center justify-center overflow-hidden bg-black">
        <canvas ref={canvasRef} className="w-full h-full"></canvas>
        <div className="absolute inset-0 bg-black/30 z-10 pointer-events-none mix-blend-multiply"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/80 z-10 pointer-events-none"></div>
        <div className="absolute inset-0 flex items-center justify-center z-20 pointer-events-none px-8">
           <h2 className="text-white text-[20vw] sm:text-[18vw] md:text-[15vw] splash-regular text-center leading-[0.85] opacity-90 drop-shadow-2xl">
             Experience <br /> Nature
           </h2>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const [isExploreOpen, setIsExploreOpen] = useState(false);
  return (
    <>
      <main>
      {/* Hero Section */}
      <section className="relative h-screen min-h-[800px] w-full flex overflow-hidden bg-[#0A0A0A] text-white">
        
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src="https://media.easemytrip.com/media/Blog/India/636933592279983958/636933592279983958wZkYEv.jpg" 
            alt="Mountains" 
            className="w-full h-full object-cover object-center opacity-80 mix-blend-luminosity brightness-75 scale-105"
          />
          {/* Gradients to darken edges and provide text readability */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/20 to-black/60"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/20"></div>
        </div>

        {/* Vertical Grid Lines */}
        <div className="absolute inset-x-12 inset-y-0 z-10 pointer-events-none flex border-x border-white/20">
          <div className="flex-1 border-r border-white/20"></div>
          <div className="flex-1 border-r border-white/20"></div>
          <div className="flex-1 border-r border-white/20"></div>
          <div className="flex-1"></div>
        </div>

        {/* TopNavBar */}
        <nav className="absolute top-0 inset-x-0 z-50 pt-10 px-12">
          <div className="w-full mx-auto flex justify-between">
            <div className="w-1/3 flex items-start">
              <div className="text-2xl font-bold tracking-tighter flex items-center gap-3 drop-shadow-lg">
                <span className="material-symbols-outlined text-[28px]">flight_takeoff</span>
                North Bengal
              </div>
            </div>
            <div className="w-1/3 flex flex-col items-center gap-3 text-sm opacity-90 font-medium">
              <a className="hover:text-white/70 transition-colors drop-shadow-md" href="#hills">Home</a>
              <a className="hover:text-white/70 transition-colors drop-shadow-md" href="#forests">About</a>
              <a className="hover:text-white/70 transition-colors drop-shadow-md" href="#rivers">Packages</a>
            </div>
            <div className="w-1/3 flex items-start justify-end">
              <button className="bg-white text-black px-6 py-2.5 rounded-full font-bold text-sm tracking-wide hover:bg-gray-200 transition-colors flex items-center gap-2 shadow-xl shadow-black/20 group">
                Book a Trip <span className="material-symbols-outlined text-[16px] leading-none group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">arrow_outward</span>
              </button>
            </div>
          </div>
        </nav>

        {/* Main Huge Text */}
        <div className="relative z-20 w-full h-full flex flex-col justify-center px-12 pb-20">
          <h1 className="font-headline font-black text-white text-[70px] sm:text-[90px] md:text-[110px] lg:text-[140px] tracking-tight leading-[0.85] uppercase w-max drop-shadow-2xl">
            Endless<br />
            Adventures<br />
            Await You
          </h1>
        </div>

        {/* Map Toggle Button */}
        <div className={`absolute bottom-8 left-12 z-40 transition-all duration-700 ease-in-out ${isExploreOpen ? 'opacity-0 pointer-events-none translate-y-10' : 'opacity-100 translate-y-0'}`}>
          <button 
            onClick={() => setIsExploreOpen(true)}
            className="flex items-center gap-3 bg-[#0E0E0E]/80 backdrop-blur-md text-white px-6 py-3 rounded-full font-bold shadow-2xl border border-white/20 hover:bg-[#1a1a1a] transition-all group cursor-pointer hover:scale-105"
          >
            <span className="material-symbols-outlined text-[20px] group-hover:rotate-12 transition-transform">explore</span>
            <span className="tracking-wide text-sm">Explore Map</span>
          </button>
        </div>

        {/* Bottom Panel Left */}
        <div className={`absolute bottom-0 left-0 z-30 w-[90%] md:w-[60%] lg:w-[480px] bg-[#0E0E0E] text-white p-8 lg:rounded-tr-3xl shadow-2xl border-t border-r border-white/10 transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${isExploreOpen ? 'translate-y-0' : 'translate-y-[110%]'}`}>
          
          <button 
            onClick={() => setIsExploreOpen(false)}
            className="absolute top-6 left-6 w-8 h-8 flex items-center justify-center bg-white/10 hover:bg-white/20 rounded-full transition-colors z-50 text-white/70 hover:text-white"
            aria-label="Close Map"
          >
            <span className="material-symbols-outlined text-[16px]">close</span>
          </button>

          {/* Abstract SVG Map mimicking screenshot */}
          <div className="relative w-full h-[220px] mb-6 overflow-visible">
            <svg viewBox="0 0 400 220" className="w-full h-full overflow-visible" strokeWidth="1">
              
              {/* Background vertical dots */}
              <path d="M50,0 L50,220 M150,0 L150,220 M250,0 L250,220 M350,0 L350,220" className="stroke-white/10" strokeDasharray="3 3" />
              
              {/* Mountain Shading */}
              <path d="M-20,220 L80,60 L140,160 L240,40 L380,220" className="stroke-white/20" strokeWidth="1" fill="url(#mountain-grad)" />
              <defs>
                <linearGradient id="mountain-grad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="rgba(255,255,255,0.15)"></stop>
                  <stop offset="100%" stopColor="rgba(14,14,14,0)"></stop>
                </linearGradient>
              </defs>
              
              {/* Topography wavy lines representing mountains */}
              <g className="stroke-white/20 fill-none" strokeWidth="0.5">
                <path d="M-10,220 L80,70 L140,170 L240,50 L380,230" />
                <path d="M0,220 L80,80 L140,180 L240,60 L380,240" />
                <path d="M10,220 L80,90 L140,190 L240,70 L380,250" />
                <path d="M20,220 L80,100 L140,200 L240,80 L380,260" />
              </g>

              {/* Dotted path crossing */}
              <path d="M0,200 C40,160 60,180 80,60 C120,160 180,100 240,40 C300,200 350,150 400,180" strokeDasharray="4 6" className="stroke-[#fb5c4e]" strokeWidth="2.5" fill="none" />
              
              {/* Nodes matching SS visually */}
              {/* Node top left */}
              <circle cx="80" cy="60" r="18" className="fill-white shadow-xl" />
              <text x="80" y="65" className="fill-black text-[18px] font-bold text-center material-symbols-outlined" textAnchor="middle">flag</text>
              
              {/* Node top right */}
              <circle cx="240" cy="40" r="14" className="fill-white shadow-xl" />
              <text x="240" y="44" className="fill-black text-[12px] font-bold text-center" textAnchor="middle">E</text>

              {/* Node middle right */}
              <circle cx="160" cy="110" r="14" className="fill-[#6dc2f2]" />
              <text x="160" y="115" className="fill-white text-[14px] font-bold text-center material-symbols-outlined shrink" textAnchor="middle">hiking</text>

              {/* Node bottom middle */}
              <circle cx="120" cy="170" r="14" className="fill-[#95cd45]" />
              <text x="120" y="175" className="fill-white text-[14px] font-bold text-center material-symbols-outlined" textAnchor="middle">forest</text>

              {/* Node middle left orange */}
              <circle cx="45" cy="130" r="14" className="fill-[#fb5c4e]" />
              <text x="45" y="135" className="fill-white text-[14px] font-bold text-center material-symbols-outlined" textAnchor="middle">wifi</text>
              
              {/* Node bottom left */}
              <circle cx="15" cy="190" r="14" className="fill-white" />
              <text x="15" y="195" className="fill-black text-[12px] font-bold text-center" textAnchor="middle">S</text>
            </svg>
          </div>

          <div className="flex items-center justify-end gap-2 text-white/80 mb-2">
            <span className="material-symbols-outlined text-[16px]">location_on</span>
            <span className="text-[13px] font-medium tracking-wide">Darjeeling, Himalayas</span>
          </div>
          
          <h2 className="text-[44px] sm:text-[54px] font-headline font-black uppercase text-right leading-[0.9] mb-4">
            Explore<br />Beyond
          </h2>
          <p className="text-[13px] text-white/70 text-right mb-6 font-medium">Explore the region's best destinations</p>
          
          <div className="flex justify-between border-t border-white/20 pt-5 text-[11px] text-white/50 uppercase tracking-[0.2em] font-medium">
            <span>(Journey)</span>
            <span>(Begins)</span>
            <span>(Now)</span>
          </div>
        </div>

        {/* Bottom Paragraph & Video Widget */}
        <div className="absolute bottom-12 right-12 z-30 lg:w-[600px] flex gap-10 items-end flex-col lg:flex-row lg:items-end">
          <p className="text-white/90 text-[15px] leading-[1.7] max-w-[320px] font-medium drop-shadow-xl">
             A diverse and scenic region of West Bengal, known for mountains, thick forests, rolling tea gardens, wild rivers, and incredible wildlife.
          </p>
          
          {/* Small Video Thumbnail Card */}
          <div className="w-[200px] h-[130px] bg-black overflow-hidden relative shadow-[0_20px_40px_rgba(0,0,0,0.5)] group cursor-pointer border border-white/20 shrink-0">
            <img 
              src="https://media.tacdn.com/media/attractions-splice-spp-674x446/06/6e/b5/40.jpg" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              alt="Video Thumbnail"
            />
            <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center border border-white/40 group-hover:bg-white/30 transition-all duration-300">
                <span className="material-symbols-outlined text-white text-[28px] drop-shadow-md">play_arrow</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Frame by Frame Scroll Animation of Homepage Video */}
      <ScrollAnimation />

        {/* Hill Stations Section */}
        <section id="hills" className="py-32 px-8 bg-[#050505] relative overflow-hidden flex flex-col justify-center perspective-[2000px]">
          
          {/* Eye-soothing background blobs */}
          <div className="absolute -left-[10%] top-[10%] w-[50vw] h-[50vw] bg-primary/10 rounded-full blur-[80px] pointer-events-none will-change-transform transform-gpu"></div>
          <div className="absolute right-[0] bottom-[10%] w-[60vw] h-[60vw] bg-secondary/5 rounded-full blur-[80px] pointer-events-none will-change-transform transform-gpu"></div>
          <div className="absolute left-[30%] top-[40%] w-[30vw] h-[30vw] bg-[#6dc2f2]/5 rounded-full blur-[80px] pointer-events-none will-change-transform transform-gpu"></div>
          
          <div className="max-w-7xl mx-auto relative z-10 w-full">
            <div className="mb-24 flex flex-col items-center text-center transform-gpu transition-transform duration-1000 hover:scale-[1.02]">
              <span className="text-secondary text-sm font-bold uppercase tracking-[0.4em] mb-4 flex items-center gap-2 drop-shadow-md">
                <span className="material-symbols-outlined text-xl">terrain</span> Mountains & Hills
              </span>
              <h2 className="the-girl-next-door-regular text-7xl md:text-9xl text-transparent bg-clip-text bg-gradient-to-r from-white via-primary to-secondary mb-6 drop-shadow-2xl hover:opacity-80 transition-all duration-[2000ms] pb-2">
                Peaks of Serenity
              </h2>
              <p className="text-white/60 max-w-2xl text-lg font-medium leading-relaxed tracking-wide">
                Experience the chilling winds of Kanchenjunga, vibrant Buddhist monasteries, and the famous Toy Train weaving through mist-covered peaks in an absolute zen state.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 md:auto-rows-[450px]">
              
              {/* Darjeeling Card */}
              <div className="lg:col-span-2 rounded-[3.5rem] overflow-hidden relative group cursor-crosshair transform-gpu transition-all duration-[1500ms] hover:scale-[1.02] hover:shadow-[0_40px_100px_rgba(0,0,0,0.8)] border border-white/5">
                <img
                  className="w-full h-full object-cover transform-gpu transition-transform duration-[3000ms] ease-out group-hover:scale-110 group-hover:-rotate-2"
                  alt="Darjeeling"
                  src="https://media.easemytrip.com/media/Blog/India/636933592279983958/636933592279983958wZkYEv.jpg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-1000"></div>
                
                {/* Floating Tag */}
                <div className="absolute top-10 right-10 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full text-white text-xs font-bold uppercase tracking-[0.2em] border border-white/20 transform-gpu transition-all duration-700 group-hover:translate-y-2 group-hover:bg-white/30 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
                  Queen of Hills
                </div>
                
                {/* Content */}
                <div className="absolute bottom-12 left-12 right-12 transform-gpu transition-all duration-1000 group-hover:-translate-y-4">
                  <h3 className="font-headline text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-2xl tracking-tighter group-hover:text-primary transition-colors duration-1000">Darjeeling</h3>
                  
                  {/* Staggered tags */}
                  <div className="flex flex-wrap gap-4 mb-6">
                    <span className="text-xs bg-black/40 backdrop-blur-md text-white border border-white/10 px-5 py-2.5 rounded-full font-bold uppercase tracking-widest transform-gpu transition-all duration-700 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 delay-100 shadow-xl">Tiger Hill</span>
                    <span className="text-xs bg-black/40 backdrop-blur-md text-white border border-white/10 px-5 py-2.5 rounded-full font-bold uppercase tracking-widest transform-gpu transition-all duration-700 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 delay-200 shadow-xl">Batasia Loop</span>
                    <span className="text-xs bg-black/40 backdrop-blur-md text-white border border-white/10 px-5 py-2.5 rounded-full font-bold uppercase tracking-widest transform-gpu transition-all duration-700 translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 delay-300 shadow-xl">Peace Pagoda</span>
                  </div>
                  
                  <p className="text-white/70 max-w-xl text-md sm:block font-medium tracking-wide transform-gpu transition-all duration-1000 translate-y-6 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 delay-[400ms] leading-relaxed drop-shadow-md">
                    Famous worldwide for its sprawling tea estates and the majestic, awe-inspiring view of the third highest peak in the world, Mount Kanchenjunga.
                  </p>
                </div>
              </div>

              {/* Kalimpong Card */}
              <div className="rounded-[3.5rem] overflow-hidden relative group cursor-pointer transform-gpu transition-all duration-[1200ms] hover:-translate-y-6 hover:shadow-[0_40px_80px_rgba(255,181,152,0.15)] bg-surface-container-low border border-white/10">
                <img
                  className="absolute inset-0 w-full h-full object-cover transform-gpu transition-transform duration-[3000ms] group-hover:scale-125 group-hover:opacity-60 opacity-30 blur-[4px] group-hover:blur-none"
                  alt="Kalimpong Background"
                  src="https://static.toiimg.com/thumb/53909065.cms?height=900&resizemode=75&width=1200"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/80 to-black"></div>
                
                <div className="absolute inset-0 p-10 flex flex-col justify-end z-10 transition-transform duration-1000 group-hover:translate-y-[-10px]">
                  <div className="bg-black/30 backdrop-blur-md p-8 rounded-[2rem] border border-white/5 group-hover:border-white/20 group-hover:bg-black/50 transition-all duration-700 shadow-2xl">
                    <h3 className="font-headline text-4xl font-black text-white mb-4 tracking-tight drop-shadow-lg">Kalimpong</h3>
                    <p className="text-white/60 text-sm font-medium leading-relaxed mb-8">
                      A tranquil hill station known for magnificent views of the Himalayas. Discover Deolo Hill and Durpin Monastery.
                    </p>
                    <div className="w-8 h-[2px] bg-white/20 mb-8 group-hover:w-full transition-all duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)]"></div>
                    <span className="inline-flex items-center gap-2 text-secondary uppercase text-xs font-bold tracking-widest group-hover:gap-6 transition-all duration-500">
                      Explore <span className="material-symbols-outlined text-sm">east</span>
                    </span>
                  </div>
                </div>
              </div>

              {/* Offbeat Trails Container */}
              <div className="rounded-[3.5rem] p-[2px] relative overflow-hidden group transform-gpu transition-all duration-[1500ms] hover:scale-[1.03] hover:shadow-[0_30px_100px_rgba(255,255,255,0.08)] bg-black">
                {/* Dynamic border glow */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[150%] h-[150%] bg-[radial-gradient(ellipse_at_center,rgba(172,207,184,0.15)_0%,transparent_70%)] opacity-30 group-hover:opacity-80 transition-opacity duration-1000 will-change-opacity pointer-events-none"></div>
                <div className="absolute inset-[2px] bg-[#0A0A0A] rounded-[3.4rem] z-0"></div>
                
                <div className="relative z-10 p-10 h-full flex flex-col">
                  <h3 className="font-headline text-3xl font-black text-white mb-10 flex items-center gap-4 tracking-tight drop-shadow-lg">
                    <span className="p-4 bg-secondary/10 text-secondary rounded-[1.5rem] material-symbols-outlined shadow-inner shadow-secondary/20">signpost</span>
                    Offbeat Trails
                  </h3>
                  <ul className="space-y-2 flex-1">
                    {['Lava & Lolegaon', 'Rishop', 'Pedong', 'Sittong', 'Tinchuley', 'Mirik'].map((place, i) => (
                      <li key={place} className="flex items-center justify-between text-white/50 hover:text-white transition-all duration-500 cursor-pointer border-b border-white/5 py-4 group/item hover:pl-6 rounded-lg hover:bg-white/5 px-2">
                         <span className="font-bold tracking-widest text-xs uppercase">{place}</span>
                         <span className="material-symbols-outlined text-[16px] opacity-0 -translate-x-6 group-hover/item:opacity-100 group-hover/item:translate-x-0 transition-all duration-500 text-primary">arrow_outward</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Offbeat Image */}
              <div className="lg:col-span-2 rounded-[3.5rem] overflow-hidden relative group transform-gpu transition-all duration-[2000ms] hover:shadow-[0_0_100px_rgba(0,0,0,0.9)] border border-white/5">
                <img
                  className="w-full h-full object-cover transform-gpu transition-transform duration-[7000ms] group-hover:scale-[1.15] filter grayscale-[40%] brightness-75 group-hover:grayscale-0 group-hover:brightness-100"
                  alt="Offbeat place"
                  src="https://proxy.cdn.zostel.com/blog_photo/20250613112501-Pedong-Village.jpg?format=jpg"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-[#050505]/40 to-transparent"></div>
                
                {/* Cinematic Letterbox effect on hover */}
                <div className="absolute top-0 left-0 w-full h-0 bg-[#050505] group-hover:h-16 transition-all duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)]"></div>
                <div className="absolute bottom-0 left-0 w-full h-0 bg-[#050505] group-hover:h-16 transition-all duration-[1500ms] ease-[cubic-bezier(0.22,1,0.36,1)]"></div>

                <div className="absolute bottom-24 left-12 z-20 overflow-hidden">
                  <h4 className="font-headline text-5xl md:text-6xl font-black text-white mb-2 tracking-tighter transform-gpu transition-transform duration-[1200ms] translate-y-full group-hover:translate-y-0 ease-[cubic-bezier(0.22,1,0.36,1)]">
                    Hidden Gems
                  </h4>
                </div>
                <div className="absolute bottom-14 left-12 z-20 overflow-hidden">
                  <p className="text-primary/90 max-w-md text-xs font-bold tracking-[0.3em] uppercase transform-gpu transition-transform duration-[1200ms] translate-y-full group-hover:translate-y-0 delay-100 ease-[cubic-bezier(0.22,1,0.36,1)]">
                    Escape the crowds • Find pristine beauty
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Dooars / Forests Section */}
        <section id="forests" className="py-32 px-8 bg-[#030A05] relative overflow-hidden flex flex-col justify-center perspective-[2000px]">
          {/* Deep Forest Magical Blobs */}
          <div className="absolute top-1/4 right-[5%] w-[40vw] h-[40vw] bg-[#95cd45]/5 rounded-full blur-[80px] pointer-events-none will-change-transform transform-gpu"></div>
          <div className="absolute bottom-1/4 left-[5%] w-[50vw] h-[50vw] bg-[#2d4c3b]/10 rounded-full blur-[80px] pointer-events-none will-change-transform transform-gpu"></div>
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-[#ede1c9]/5 rounded-full blur-[80px] pointer-events-none will-change-transform transform-gpu"></div>
          
          <div className="max-w-7xl mx-auto relative z-10 w-full">
            <div className="mb-32 flex flex-col items-center lg:items-start text-center lg:text-left transform-gpu transition-all duration-1000">
              <span className="text-[#95cd45] text-sm font-bold uppercase tracking-[0.5em] mb-6 flex items-center gap-4 drop-shadow-[0_0_15px_rgba(149,205,69,0.5)]">
                <span className="w-12 h-[2px] bg-gradient-to-r from-transparent via-[#95cd45] to-transparent"></span> 
                The Wild East
                <span className="w-12 h-[2px] bg-gradient-to-r from-transparent via-[#95cd45] to-transparent block lg:hidden"></span> 
              </span>
              <h2 className="the-girl-next-door-regular text-7xl md:text-9xl text-transparent bg-clip-text bg-gradient-to-br from-white via-[#e8f5e9] to-[#2d4c3b] mb-8 drop-shadow-2xl hover:opacity-80 transition-all duration-[2000ms] pb-2">
                Forests & Dooars
              </h2>
              <p className="text-white/60 max-w-2xl text-lg md:text-xl font-medium leading-relaxed tracking-wide">
                The lush alluvial floodplains in northeastern India hold dense canopies, vast sanctuaries, and roaring rivers. Step gently into the domain of the Indian Rhinoceros and the elusive Bengal Tiger.
              </p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              
              {/* Jaldapara Card */}
              <div className="group rounded-[3rem] overflow-hidden relative h-[500px] transform-gpu transition-all duration-[1500ms] hover:-translate-y-6 hover:shadow-[0_40px_100px_rgba(149,205,69,0.15)] border border-[#2d4c3b]/30 bg-black cursor-crosshair">
                 <img src="https://www.gorumaranationalpark.com/images/jeep-safari.jpg" className="absolute inset-0 w-full h-full object-cover transform-gpu transition-all duration-[5000ms] group-hover:scale-125 filter group-hover:saturate-[1.5] group-hover:brightness-110 opacity-70 group-hover:opacity-100" alt="Jaldapara Safari" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#030A05] via-[#030A05]/60 to-transparent"></div>
                 
                 <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end transform-gpu transition-all duration-1000 group-hover:-translate-y-2">
                    <div className="bg-[#030A05]/40 backdrop-blur-md p-6 rounded-[2rem] border border-white/5 group-hover:border-[#95cd45]/30 transition-all duration-700 shadow-2xl relative overflow-hidden">
                       <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-bl from-[#95cd45] to-transparent transition-opacity duration-1000"></div>
                       <h3 className="text-3xl font-headline font-black text-white mb-2 drop-shadow-lg tracking-tight group-hover:text-[#95cd45] transition-colors duration-700 relative z-10">Jaldapara</h3>
                       <div className="h-0 group-hover:h-[60px] opacity-0 group-hover:opacity-100 transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden">
                         <p className="text-xs text-white/60 leading-relaxed relative z-10 pt-2">
                           Famous for its large population of one-horned rhinoceros and elephant safaris traversing dense elephant grass.
                         </p>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Gorumara Card */}
              <div className="group rounded-[3rem] overflow-hidden relative h-[500px] lg:mt-16 transform-gpu transition-all duration-[1500ms] hover:-translate-y-6 hover:shadow-[0_40px_100px_rgba(149,205,69,0.15)] border border-[#2d4c3b]/30 bg-black cursor-crosshair">
                 <img src="https://www.treksandtrails.org/system/images/000/443/348/798e95d3d9b9ed6790f9057d6eed94ac/banner/Gorumara_National_Park.jpg" className="absolute inset-0 w-full h-full object-cover transform-gpu transition-all duration-[5000ms] group-hover:scale-125 filter group-hover:saturate-[1.5] group-hover:brightness-110 opacity-70 group-hover:opacity-100" alt="Gorumara" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#030A05] via-[#030A05]/60 to-transparent"></div>
                 
                 <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end transform-gpu transition-all duration-1000 group-hover:-translate-y-2">
                    <div className="bg-[#030A05]/40 backdrop-blur-md p-6 rounded-[2rem] border border-white/5 group-hover:border-[#ede1c9]/30 transition-all duration-700 shadow-2xl relative overflow-hidden">
                       <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-bl from-[#ede1c9] to-transparent transition-opacity duration-1000"></div>
                       <h3 className="text-3xl font-headline font-black text-white mb-2 drop-shadow-lg tracking-tight group-hover:text-[#ede1c9] transition-colors duration-700 relative z-10">Gorumara</h3>
                       <div className="h-0 group-hover:h-[60px] opacity-0 group-hover:opacity-100 transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden">
                         <p className="text-xs text-white/60 leading-relaxed relative z-10 pt-2">
                           A diverse park with dense mixed forests and grasslands, known historically for its enormous bison & rhino population.
                         </p>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Buxa Card */}
              <div className="group rounded-[3rem] overflow-hidden relative h-[500px] transform-gpu transition-all duration-[1500ms] hover:-translate-y-6 hover:shadow-[0_40px_100px_rgba(149,205,69,0.15)] border border-[#2d4c3b]/30 bg-black cursor-crosshair">
                 <img src="https://dynamic-media-cdn.tripadvisor.com/media/photo-o/12/dc/df/0c/hanging-bridge.jpg?h=1200&s=1&w=1200" className="absolute inset-0 w-full h-full object-cover transform-gpu transition-all duration-[5000ms] group-hover:scale-125 filter group-hover:saturate-[1.5] group-hover:brightness-110 opacity-70 group-hover:opacity-100 grayscale-[20%] group-hover:grayscale-0" alt="Buxa" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#030A05] via-[#030A05]/60 to-transparent"></div>
                 
                 {/* Creepy vines detail overlaid */}
                 <div className="absolute inset-0 opacity-0 group-hover:opacity-20 transition-opacity duration-1000 pointer-events-none mix-blend-overlay"></div>

                 <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end transform-gpu transition-all duration-1000 group-hover:-translate-y-2">
                    <div className="bg-[#030A05]/40 backdrop-blur-md p-6 rounded-[2rem] border border-white/5 group-hover:border-[#ff9c73]/30 transition-all duration-700 shadow-2xl relative overflow-hidden">
                       <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-bl from-[#ff9c73] to-transparent transition-opacity duration-1000"></div>
                       <h3 className="text-3xl font-headline font-black text-white mb-2 drop-shadow-lg tracking-tight group-hover:text-[#ff9c73] transition-colors duration-700 relative z-10 leading-none">Buxa Tiger</h3>
                       <div className="h-0 group-hover:h-[80px] opacity-0 group-hover:opacity-100 transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden">
                         <p className="text-xs text-white/60 leading-relaxed relative z-10 pt-4">
                           Nestled within the Buxa National Park lies a historic, haunting fort enveloped by a dense biodiversity hotspot.
                         </p>
                       </div>
                    </div>
                 </div>
              </div>

              {/* Dooars Scenic Spot */}
              <div className="group rounded-[3rem] overflow-hidden relative h-[500px] lg:mt-16 transform-gpu transition-all duration-[1500ms] hover:-translate-y-6 hover:shadow-[0_40px_100px_rgba(149,205,69,0.15)] border border-[#2d4c3b]/30 bg-black cursor-crosshair">
                 <img src="https://upload.wikimedia.org/wikipedia/commons/b/bc/Samsing,_Sikkim,_near_West_Bengal_border,_the_river_and_the_valley_2012.jpg" className="absolute inset-0 w-full h-full object-cover transform-gpu transition-all duration-[5000ms] group-hover:scale-125 filter group-hover:saturate-[1.5] group-hover:brightness-110 opacity-70 group-hover:opacity-100" alt="Samsing" />
                 <div className="absolute inset-0 bg-gradient-to-t from-[#030A05] via-[#030A05]/60 to-transparent"></div>
                 
                 <div className="absolute inset-x-0 bottom-0 p-6 flex flex-col justify-end transform-gpu transition-all duration-1000 group-hover:-translate-y-2">
                    <div className="bg-[#030A05]/40 backdrop-blur-md p-6 rounded-[2rem] border border-white/5 group-hover:border-[#6dc2f2]/30 transition-all duration-700 shadow-2xl relative overflow-hidden">
                       <div className="absolute inset-0 opacity-0 group-hover:opacity-10 bg-gradient-to-bl from-[#6dc2f2] to-transparent transition-opacity duration-1000"></div>
                       <h3 className="text-3xl font-headline font-black text-white mb-2 drop-shadow-lg tracking-tight group-hover:text-[#6dc2f2] transition-colors duration-700 relative z-10 leading-tight">Samsing & Murti</h3>
                       <div className="h-0 group-hover:h-[60px] opacity-0 group-hover:opacity-100 transition-all duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] overflow-hidden">
                         <p className="text-xs text-white/60 leading-relaxed relative z-10 pt-4">
                           Lush emerald tea gardens, endlessly rolling landscapes, and crystal clear meandering rivers carving the earth.
                         </p>
                       </div>
                    </div>
                 </div>
              </div>

            </div>
          </div>
        </section>

        {/* Rivers & Heritage - Landscape Showcase */}
        <section id="rivers" className="py-24 px-8 bg-background">
          <div className="max-w-7xl mx-auto">
             
             {/* Divider */}
             <div className="w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent mb-24"></div>

             <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                {/* Visual */}
                <div className="relative h-[600px] w-full rounded-[3rem] overflow-hidden shadow-2xl group">
                   <img src="https://upload.wikimedia.org/wikipedia/commons/2/21/Bridge_at_Teesta.jpg" alt="Teesta River" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                   <div className="absolute inset-0 bg-gradient-to-tr from-surface via-transparent to-transparent opacity-80"></div>
                   
                   {/* Overlay floating card */}
                   <div className="absolute bottom-10 left-10 right-10 md:right-auto md:w-[400px] bg-surface/80 backdrop-blur-xl p-8 rounded-[2rem] border border-white/10">
                      <h4 className="text-2xl font-bold text-on-surface mb-3 flex items-center gap-2">
                         <span className="material-symbols-outlined text-secondary">water</span>
                         Teesta & Mirik
                      </h4>
                      <p className="text-sm text-on-surface-variant mb-4">
                         The mighty Teesta River courses through the mountains, forming deep gorges and valleys. Witness the Coronation Bridge, or rest by the tranquil Sumendu Lake in Mirik.
                      </p>
                      <button className="text-secondary text-sm font-bold uppercase tracking-wider flex items-center gap-1 hover:gap-2 transition-all">
                         View Waterscapes <span className="material-symbols-outlined text-[16px]">east</span>
                      </button>
                   </div>
                </div>

                {/* Heritage Content */}
                <div id="heritage" className="space-y-10">
                   <div>
                     <span className="text-tertiary text-sm font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                        <span className="material-symbols-outlined text-lg">castle</span> Culture & History
                     </span>
                     <h2 className="font-headline font-bold text-4xl md:text-5xl text-on-surface mb-6 tracking-tight">
                        Living Heritage
                     </h2>
                     <p className="text-on-surface-variant text-lg font-light leading-relaxed">
                        Beyond the natural landscapes, North Bengal is steeped in rich history. From palatial architecture in Cooch Behar to the mystical monasteries perched on the hills of Darjeeling.
                     </p>
                   </div>
                   
                   <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                      <div className="flex gap-4 items-start p-6 rounded-[2rem] bg-surface-container-high/30 hover:bg-surface-container border border-white/5 transition-colors">
                         <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                            <img src="https://upload.wikimedia.org/wikipedia/commons/8/81/The_Cooch_Behar_Palace_or_the_Cooch_Behar_Rajbari%2C_Cooch_Behar_District%2C_West_Bengal%2C_India_01.jpg" className="w-full h-full object-cover" alt="Palace" />
                         </div>
                         <div>
                            <h5 className="font-bold text-on-surface mb-1">Cooch Behar Palace</h5>
                            <p className="text-xs text-on-surface-variant">A magnificent palace inspired by the Italian Renaissance aesthetic.</p>
                         </div>
                      </div>
                      <div className="flex gap-4 items-start p-6 rounded-[2rem] bg-surface-container-high/30 hover:bg-surface-container border border-white/5 transition-colors">
                         <div className="w-16 h-16 rounded-2xl overflow-hidden shrink-0">
                            <img src="https://www.sterlingholidays.com/activities/kalimpong/durpin-monastery-activity.jpg.imgw.1280.1280.jpeg" className="w-full h-full object-cover" alt="Monastery" />
                         </div>
                         <div>
                            <h5 className="font-bold text-on-surface mb-1">Ancient Monasteries</h5>
                            <p className="text-xs text-on-surface-variant">Tibetan Buddhist monasteries dotting the landscape offering deep peace.</p>
                         </div>
                      </div>
                   </div>

                   <div className="pt-4">
                      <h4 className="text-on-surface font-bold text-lg mb-4">Major Transit Hubs:</h4>
                      <div className="flex flex-wrap gap-3">
                         <span className="px-4 py-2 rounded-full border border-outline-variant text-sm text-on-surface-variant hover:bg-white/5 transition-colors">Siliguri</span>
                         <span className="px-4 py-2 rounded-full border border-outline-variant text-sm text-on-surface-variant hover:bg-white/5 transition-colors">Jalpaiguri</span>
                         <span className="px-4 py-2 rounded-full border border-outline-variant text-sm text-on-surface-variant hover:bg-white/5 transition-colors">Alipurduar</span>
                         <span className="px-4 py-2 rounded-full border border-outline-variant text-sm text-on-surface-variant hover:bg-white/5 transition-colors">Cooch Behar</span>
                      </div>
                   </div>
                </div>
             </div>
          </div>
        </section>

        {/* Newsletter / CTA Section */}
        <section className="py-24 px-8">
          <div className="max-w-5xl mx-auto rounded-[3rem] bg-gradient-to-br from-surface-container-high to-surface-container p-12 md:p-20 text-center relative overflow-hidden border border-white/5">
            {/* Abstract organic shape */}
            <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[80px] translate-x-1/3 -translate-y-1/3 pointer-events-none"></div>
            
            <h2 className="font-headline font-bold text-4xl md:text-5xl text-on-surface mb-6">
              Plan Your Adventure
            </h2>
            <p className="text-on-surface-variant text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed font-light">
               Whether you're looking for a 3–7 day itinerary, comparing budget vs luxury stays, or hunting for hidden gems without the tourist crowds, our experts can guide you.
            </p>
            <form className="max-w-lg mx-auto flex flex-col md:flex-row gap-4 relative z-10">
              <input
                className="flex-1 bg-surface-container-lowest border border-outline-variant/30 rounded-full px-8 py-4 text-on-surface focus:outline-none focus:border-primary transition-all placeholder:text-on-surface-variant/50"
                placeholder="Enter your email address"
                type="email"
              />
              <button className="bg-primary text-on-primary px-8 py-4 rounded-full font-bold whitespace-nowrap shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all uppercase tracking-wider text-sm">
                Get Itinerary
              </button>
            </form>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-surface-container-lowest w-full py-12 px-8 border-t border-outline-variant/20 mt-10">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-10">
          <div className="flex flex-col items-center md:items-start gap-4">
            <div className="text-xl font-bold text-on-surface tracking-tighter flex items-center gap-2">
              <span className="material-symbols-outlined text-primary">landscape</span>
              North Bengal Canvas
            </div>
            <p className="text-on-surface-variant font-body text-sm tracking-wide text-center md:text-left">
              © 2026 Crafted for explorers of the East.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-8 text-on-surface-variant font-body text-sm tracking-wide">
            <a className="hover:text-primary transition-all" href="#">Destinations</a>
            <a className="hover:text-primary transition-all" href="#">Itineraries</a>
            <a className="hover:text-primary transition-all" href="#">Culture</a>
            <a className="hover:text-primary transition-all" href="#">Contact</a>
          </div>
          <div className="flex gap-6">
            <a className="text-on-surface-variant hover:text-primary transition-all" href="#">
              <span className="material-symbols-outlined">public</span>
            </a>
            <a className="text-on-surface-variant hover:text-primary transition-all" href="#">
              <span className="material-symbols-outlined">photo_camera</span>
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
