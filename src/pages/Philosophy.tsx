import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Navigation from '@/components/custom/Navigation';

gsap.registerPlugin(ScrollTrigger);

const philosophies = [
  {
    id: 'confucianism',
    name: '儒家',
    nameEn: 'Confucianism',
    image: '/philosophy-confucianism.jpg',
    color: '#8B4513',
    principles: ['仁义礼智信', '中庸之道', '修身齐家治国平天下'],
    description: '儒家思想强调道德修养和社会秩序。围棋被视为培养君子品格的工具，对弈中体现礼仪、尊重与自我约束。',
    connection: '围棋的"手谈"传统，体现了儒家"君子和而不同"的理念。'
  },
  {
    id: 'taoism',
    name: '道家',
    nameEn: 'Taoism',
    image: '/philosophy-taoism.jpg',
    color: '#2D5A4A',
    principles: ['道法自然', '无为而治', '阴阳平衡'],
    description: '道家追求与自然和谐共处，顺应天道。围棋的黑白二子象征阴阳，棋局变化体现"道生一，一生二，二生三，三生万物"。',
    connection: '围棋中的"势"与"地"的平衡，正是道家阴阳思想的体现。'
  },
  {
    id: 'buddhism',
    name: '佛家',
    nameEn: 'Buddhism',
    image: '/philosophy-buddhism.jpg',
    color: '#8B7D6B',
    principles: ['空性智慧', '因果轮回', '明心见性'],
    description: '佛教强调内心的宁静与智慧的觉悟。围棋对弈需要专注当下，放下执念，这与禅宗的"明心见性"不谋而合。',
    connection: '围棋的"空"概念与佛家的"空性"有着深刻的哲学关联。'
  }
];

const Philosophy = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const panelsRef = useRef<HTMLDivElement>(null);
  const [activePanel, setActivePanel] = useState<string | null>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(titleRef.current,
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );

      const panels = panelsRef.current?.querySelectorAll('.philosophy-panel');
      if (panels) {
        panels.forEach((panel, index) => {
          gsap.fromTo(panel,
            { opacity: 0, width: '0%' },
            {
              opacity: 1,
              width: '33.333%',
              duration: 0.8,
              delay: index * 0.2,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: panelsRef.current,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
              }
            }
          );
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <div className="relative min-h-screen bg-[#F5F0E8]">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <section
        ref={sectionRef}
        className="relative py-24 md:py-32 overflow-hidden"
        style={{ background: '#F5F0E8' }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Title */}
          <div ref={titleRef} className="text-center mb-16">
            <h2 className="font-calligraphy text-5xl md:text-6xl text-gray-800 mb-4">
              哲学
            </h2>
            <p className="text-gray-500 text-lg tracking-widest">
              三教合一，智慧交融
            </p>
            <div className="mt-6 flex justify-center">
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gray-400 to-transparent" />
            </div>
          </div>

          {/* Philosophy Panels */}
          <div
            ref={panelsRef}
            className="flex flex-col md:flex-row gap-4 min-h-[600px]"
          >
            {philosophies.map((philosophy) => (
              <div
                key={philosophy.id}
                className={`philosophy-panel relative overflow-hidden rounded-lg cursor-pointer transition-all duration-500 ${
                  activePanel === philosophy.id ? 'md:flex-[2]' : 'md:flex-1'
                }`}
                onMouseEnter={() => setActivePanel(philosophy.id)}
                onMouseLeave={() => setActivePanel(null)}
                style={{
                  backgroundColor: 'rgba(0,0,0,0.05)'
                }}
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={philosophy.image}
                    alt={philosophy.name}
                    className="w-full h-full object-cover transition-transform duration-700"
                    style={{
                      transform: activePanel === philosophy.id ? 'scale(1.1)' : 'scale(1)'
                    }}
                  />
                  <div
                    className="absolute inset-0 transition-opacity duration-500"
                    style={{
                      background: `linear-gradient(to top, ${philosophy.color}ee 0%, ${philosophy.color}99 30%, transparent 100%)`,
                      opacity: activePanel === philosophy.id ? 1 : 0.7
                    }}
                  />
                </div>

                {/* Content */}
                <div className="relative h-full flex flex-col justify-end p-6 text-white">
                  <div className="mb-4">
                    <span className="text-xs uppercase tracking-widest opacity-70">
                      {philosophy.nameEn}
                    </span>
                    <h3 className="font-calligraphy text-4xl md:text-5xl mt-1">
                      {philosophy.name}
                    </h3>
                  </div>

                  <div
                    className={`overflow-hidden transition-all duration-500 ${
                      activePanel === philosophy.id ? 'max-h-96 opacity-100' : 'max-h-0 md:max-h-0 opacity-0'
                    }`}
                  >
                    {/* Principles */}
                    <div className="flex flex-wrap gap-2 mb-4">
                      {philosophy.principles.map((principle, index) => (
                        <span
                          key={index}
                          className="px-3 py-1 text-xs bg-white/20 rounded-full backdrop-blur-sm"
                        >
                          {principle}
                        </span>
                      ))}
                    </div>

                    <p className="text-sm leading-relaxed mb-4 opacity-90">
                      {philosophy.description}
                    </p>

                    <div className="pt-4 border-t border-white/20">
                      <p className="text-xs italic opacity-80">
                        <span className="font-medium">与围棋的关联：</span>
                        {philosophy.connection}
                      </p>
                    </div>
                  </div>

                  {/* Collapsed view indicator */}
                  {activePanel !== philosophy.id && (
                    <div className="hidden md:block mt-4">
                      <div className="w-8 h-0.5 bg-white/50" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>

          {/* Bottom insight */}
          <div className="mt-12 text-center">
            <p className="text-gray-600 text-lg leading-relaxed max-w-3xl mx-auto">
              围棋被誉为"手谈"，不仅是智力的较量，更是心灵的对话。
              儒家的礼仪、道家的自然、佛家的空性，在方寸棋盘上交融贯通，
              体现了中国传统文化的深邃智慧。
            </p>
          </div>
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

export default Philosophy;
