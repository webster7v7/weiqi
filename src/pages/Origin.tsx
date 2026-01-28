import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import Navigation from '@/components/custom/Navigation';

const timelineData = [
  {
    era: '尧帝时期',
    period: '约公元前2300年',
    title: '围棋诞生',
    description: '相传尧帝造围棋以教育其子丹朱，开启围棋四千年的历史。围棋最初名为"弈"，是中国最古老的棋类游戏。',
    highlight: '起源'
  },
  {
    era: '春秋战国',
    period: '公元前770-221年',
    title: '围棋兴盛',
    description: '围棋在士大夫阶层广泛流传，孔子、孟子等思想家都曾论述围棋。《论语》中记载："饱食终日，无所用心，难矣哉！不有博弈者乎？"',
    highlight: '发展'
  },
  {
    era: '唐代',
    period: '公元618-907年',
    title: '围棋鼎盛',
    description: '唐代是围棋发展的黄金时期，唐玄宗设立棋待诏制度，专业棋手地位崇高。日本遣唐使将围棋带回日本，开启围棋国际化之路。',
    highlight: '繁荣'
  },
  {
    era: '现代',
    period: '20世纪至今',
    title: '人工智能时代',
    description: '2016年，AlphaGo击败世界冠军李世石，开启围棋AI时代。如今，AI成为棋手训练的重要工具，推动围棋理论革新。',
    highlight: '革新'
  }
];

const Origin = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Title animation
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

      // Timeline items animation
      const items = timelineRef.current?.querySelectorAll('.timeline-item');
      if (items) {
        items.forEach((item, index) => {
          gsap.fromTo(item,
            { opacity: 0, x: index % 2 === 0 ? -50 : 50 },
            {
              opacity: 1,
              x: 0,
              duration: 0.8,
              ease: 'power2.out',
              scrollTrigger: {
                trigger: item,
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
        style={{ background: 'linear-gradient(180deg, #EDE8E0 0%, #F5F0E8 100%)' }}
      >
        {/* Background texture */}
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: 'url(/scroll-texture.jpg)',
            backgroundSize: 'cover',
            backgroundPosition: 'center'
          }}
        />

        <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Title */}
          <div ref={titleRef} className="text-center mb-20">
            <h2 className="font-calligraphy text-5xl md:text-6xl text-gray-800 mb-4">
              起源
            </h2>
            <p className="text-gray-500 text-lg tracking-widest">
              穿越千年的旅程
            </p>
            <div className="mt-6 flex justify-center">
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gray-400 to-transparent" />
            </div>
          </div>

          {/* Timeline */}
          <div ref={timelineRef} className="relative">
            {/* Center line */}
            <div className="absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-gray-300 to-transparent hidden md:block" />

            {timelineData.map((item, index) => (
              <div
                key={item.era}
                className={`timeline-item relative flex flex-col md:flex-row items-center mb-16 last:mb-0 ${
                  index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                }`}
              >
                {/* Content */}
                <div className={`w-full md:w-5/12 ${index % 2 === 0 ? 'md:text-right md:pr-12' : 'md:text-left md:pl-12'}`}>
                  <div className="bg-white/80 backdrop-blur-sm rounded-lg p-6 shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <span className="inline-block px-3 py-1 text-xs font-medium text-white bg-gray-700 rounded-full mb-3">
                      {item.highlight}
                    </span>
                    <h3 className="font-calligraphy text-2xl text-gray-800 mb-1">
                      {item.era}
                    </h3>
                    <p className="text-sm text-gray-500 mb-3">
                      {item.period}
                    </p>
                    <h4 className="text-lg font-medium text-gray-700 mb-2">
                      {item.title}
                    </h4>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>

                {/* Center dot */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 items-center justify-center">
                  <div className="w-4 h-4 bg-gray-700 rounded-full border-4 border-white shadow-md" />
                </div>

                {/* Empty space for other side */}
                <div className="hidden md:block w-5/12" />
              </div>
            ))}
          </div>

          {/* Decorative stones */}
          <div className="absolute top-20 left-10 opacity-20">
            <div className="w-12 h-12 black-stone rounded-full stone-3d" />
          </div>
          <div className="absolute bottom-20 right-10 opacity-20">
            <div className="w-10 h-10 white-stone rounded-full stone-3d" />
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

export default Origin;
