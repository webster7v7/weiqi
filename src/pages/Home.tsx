import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import Navigation from '@/components/custom/Navigation';

gsap.registerPlugin(ScrollTrigger);

const Home = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const stonesRef = useRef<HTMLDivElement>(null);
  const taijiRef = useRef<HTMLDivElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 50, clipPath: 'polygon(0 0, 100% 0, 100% 0, 0 0)' },
        { opacity: 1, y: 0, clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 1.5, delay: 0.2, ease: 'power3.out' }
      );

      // Subtitle animation
      gsap.fromTo(subtitleRef.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 1, delay: 1, ease: 'power2.out' }
      );

      // Stones animation
      const stones = stonesRef.current?.querySelectorAll('.go-stone');
      if (stones) {
        gsap.fromTo(stones,
          { scale: 0, rotation: () => gsap.utils.random(-180, 180) },
          { scale: 1, rotation: 0, duration: 1.8, delay: 0.5, ease: 'elastic.out(1, 0.5)', stagger: 0.2 }
        );
      }

      // Taiji rotation
      gsap.to(taijiRef.current, {
        rotation: 360,
        duration: 60,
        repeat: -1,
        ease: 'none'
      });
    }, heroRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const rect = heroRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / rect.width;
      const y = (e.clientY - rect.top - rect.height / 2) / rect.height;
      setMousePos({ x, y });
    };

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const scrollToContent = () => {
    window.scrollTo({ top: window.innerHeight, behavior: 'smooth' });
  };

  return (
    <div className="relative min-h-screen bg-[#F5F0E8]">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative min-h-screen w-full flex items-center justify-center overflow-hidden"
        style={{ background: 'linear-gradient(180deg, #F5F0E8 0%, #EDE8E0 100%)' }}
      >
        {/* Paper texture overlay */}
        <div className="absolute inset-0 paper-texture pointer-events-none" />

        {/* Taiji background */}
        <div
          ref={taijiRef}
          className="absolute opacity-10"
          style={{
            width: '600px',
            height: '600px',
            transform: `translate(${mousePos.x * 20}px, ${mousePos.y * 20}px)`,
            transition: 'transform 0.3s ease-out'
          }}
        >
          <img
            src="/taiji-bg.jpg"
            alt="Taiji"
            className="w-full h-full object-contain"
          />
        </div>

        {/* Floating stones */}
        <div
          ref={stonesRef}
          className="absolute inset-0 pointer-events-none"
        >
          {/* Black stone 1 */}
          <div
            className="go-stone absolute black-stone rounded-full stone-3d"
            style={{
              width: '80px',
              height: '80px',
              top: '15%',
              right: '20%',
              transform: `translate(${mousePos.x * -30}px, ${mousePos.y * -30}px)`,
              transition: 'transform 0.5s ease-out'
            }}
          />

          {/* White stone 1 */}
          <div
            className="go-stone absolute white-stone rounded-full stone-3d"
            style={{
              width: '60px',
              height: '60px',
              top: '25%',
              left: '15%',
              transform: `translate(${mousePos.x * -20}px, ${mousePos.y * -20}px)`,
              transition: 'transform 0.5s ease-out'
            }}
          />

          {/* Black stone 2 */}
          <div
            className="go-stone absolute black-stone rounded-full stone-3d"
            style={{
              width: '50px',
              height: '50px',
              bottom: '30%',
              left: '25%',
              transform: `translate(${mousePos.x * -25}px, ${mousePos.y * -25}px)`,
              transition: 'transform 0.5s ease-out'
            }}
          />

          {/* White stone 2 */}
          <div
            className="go-stone absolute white-stone rounded-full stone-3d"
            style={{
              width: '70px',
              height: '70px',
              bottom: '20%',
              right: '15%',
              transform: `translate(${mousePos.x * -35}px, ${mousePos.y * -35}px)`,
              transition: 'transform 0.5s ease-out'
            }}
          />
        </div>

        {/* Main content */}
        <div className="relative z-10 text-center px-4">
          <h1
            ref={titleRef}
            className="font-calligraphy text-8xl md:text-9xl lg:text-[12rem] text-gray-800 mb-6 tracking-wider"
            style={{ textShadow: '4px 4px 8px rgba(0,0,0,0.1)' }}
          >
            围棋
          </h1>

          <p
            ref={subtitleRef}
            className="text-xl md:text-2xl lg:text-3xl text-gray-600 tracking-widest font-light"
          >
            千年智慧，方寸之间
          </p>

          <div className="mt-12 flex justify-center gap-4">
            <div className="w-16 h-1 bg-gradient-to-r from-transparent via-gray-400 to-transparent" />
          </div>

          <p className="mt-8 text-gray-500 text-sm tracking-wide">
            探索起源 · 领悟规则 · 感受文化
          </p>
        </div>

        {/* Scroll indicator */}
        <button
          onClick={scrollToContent}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 text-gray-400 hover:text-gray-600 transition-colors cursor-pointer"
          aria-label="Scroll to content"
        >
          <ChevronDown className="w-8 h-8 animate-bounce" />
        </button>

        {/* Ink wash decorations */}
        <div className="absolute top-0 left-0 w-64 h-64 opacity-5">
          <div className="w-full h-full rounded-full bg-gradient-radial from-gray-800 to-transparent" />
        </div>
        <div className="absolute bottom-0 right-0 w-96 h-96 opacity-5">
          <div className="w-full h-full rounded-full bg-gradient-radial from-gray-800 to-transparent" />
        </div>
      </section>

      {/* Global paper texture overlay */}
      <div
        className="fixed inset-0 pointer-events-none z-50 opacity-[0.02]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`
        }}
      />
    </div>
  );
};

export default Home;
