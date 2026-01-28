import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Music, PenTool, Image, Gamepad2 } from 'lucide-react';
import Navigation from '@/components/custom/Navigation';

gsap.registerPlugin(ScrollTrigger);

const culturalElements = [
  {
    id: 'music',
    title: '琴',
    subtitle: '古琴雅韵',
    icon: <Music className="w-8 h-8" />,
    image: '/culture-music.jpg',
    description: '古琴是中国最古老的弹拨乐器之一，与围棋同为文人四艺。琴音清雅悠远，与围棋的沉静思考相得益彰。',
    quote: '琴棋书画，文人四艺'
  },
  {
    id: 'go',
    title: '棋',
    subtitle: '围棋智慧',
    icon: <Gamepad2 className="w-8 h-8" />,
    image: '/culture-go-game.jpg',
    description: '围棋被誉为"手谈"，是东方智慧的结晶。十九路棋盘，黑白二子，蕴含着无穷的变数与哲理。',
    quote: '纹枰对坐，其乐无穷'
  },
  {
    id: 'calligraphy',
    title: '书',
    subtitle: '书法神韵',
    icon: <PenTool className="w-8 h-8" />,
    image: '/culture-calligraphy.jpg',
    description: '书法艺术与围棋一样，讲究气韵生动。一笔一画间，体现的是书写者的心境与修养。',
    quote: '字如其人，棋如其心'
  },
  {
    id: 'painting',
    title: '画',
    subtitle: '丹青意境',
    icon: <Image className="w-8 h-8" />,
    image: '/culture-painting.jpg',
    description: '中国画的留白艺术与围棋的"气"有异曲同工之妙。虚实相生，无画处皆成妙境。',
    quote: '虚实相生，无画处皆成妙境'
  }
];

const Culture = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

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

      const cards = cardsRef.current?.querySelectorAll('.culture-card');
      if (cards) {
        cards.forEach((card, index) => {
          gsap.fromTo(card,
            { opacity: 0, y: 80, rotation: gsap.utils.random(-5, 5) },
            {
              opacity: 1,
              y: 0,
              rotation: gsap.utils.random(-3, 3),
              duration: 0.8,
              delay: index * 0.15,
              ease: 'power3.out',
              scrollTrigger: {
                trigger: card,
                start: 'top 85%',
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
        style={{ background: 'linear-gradient(180deg, #F5F0E8 0%, #EDE8E0 100%)' }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Title */}
          <div ref={titleRef} className="text-center mb-16">
            <h2 className="font-calligraphy text-5xl md:text-6xl text-gray-800 mb-4">
              文化
            </h2>
            <p className="text-gray-500 text-lg tracking-widest">
              琴棋书画，文人四艺
            </p>
            <div className="mt-6 flex justify-center">
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gray-400 to-transparent" />
            </div>
          </div>

          {/* Cultural Cards */}
          <div
            ref={cardsRef}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6"
          >
            {culturalElements.map((element) => (
              <div
                key={element.id}
                className="culture-card relative group"
                onMouseEnter={() => setHoveredCard(element.id)}
                onMouseLeave={() => setHoveredCard(null)}
              >
                <div
                  className={`relative overflow-hidden rounded-lg shadow-lg transition-all duration-500 ${
                    hoveredCard === element.id ? 'scale-105 shadow-2xl z-10' : ''
                  } ${hoveredCard && hoveredCard !== element.id ? 'opacity-60 scale-95' : ''}`}
                  style={{
                    transform: `rotate(${hoveredCard === element.id ? 0 : gsap.utils.random(-2, 2)}deg)`
                  }}
                >
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={element.image}
                      alt={element.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />

                    {/* Icon overlay */}
                    <div className="absolute top-4 right-4 p-2 bg-white/90 rounded-full text-gray-800">
                      {element.icon}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
                    <div className="flex items-baseline gap-2 mb-2">
                      <span className="font-calligraphy text-3xl">{element.title}</span>
                      <span className="text-sm opacity-80">{element.subtitle}</span>
                    </div>

                    <div
                      className={`overflow-hidden transition-all duration-500 ${
                        hoveredCard === element.id ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      <p className="text-sm text-gray-200 leading-relaxed mb-3">
                        {element.description}
                      </p>
                      <p className="text-xs italic text-gray-300">
                        "{element.quote}"
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Bottom quote */}
          <div className="mt-16 text-center">
            <blockquote className="font-calligraphy text-2xl md:text-3xl text-gray-700 italic">
              "善棋者筹谋不惧，善琴者通达从容"
            </blockquote>
            <cite className="block mt-4 text-gray-500 text-sm">
              — 古人论四艺
            </cite>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 opacity-10">
          <div className="w-full h-full black-stone rounded-full" />
        </div>
        <div className="absolute bottom-10 right-10 w-16 h-16 opacity-10">
          <div className="w-full h-full white-stone rounded-full" />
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

export default Culture;
