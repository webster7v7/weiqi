import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Info, Circle, X } from 'lucide-react';
import Navigation from '@/components/custom/Navigation';

gsap.registerPlugin(ScrollTrigger);

interface Stone {
  x: number;
  y: number;
  color: 'black' | 'white';
  id: string;
}

const Rules = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const boardRef = useRef<HTMLDivElement>(null);
  const [stones, setStones] = useState<Stone[]>([
    { x: 3, y: 3, color: 'black', id: '1' },
    { x: 4, y: 3, color: 'white', id: '2' },
    { x: 3, y: 4, color: 'white', id: '3' },
    { x: 4, y: 4, color: 'black', id: '4' },
    { x: 5, y: 4, color: 'white', id: '5' },
    { x: 4, y: 5, color: 'white', id: '6' },
    { x: 5, y: 5, color: 'black', id: '7' },
  ]);
  const [hoveredCell, setHoveredCell] = useState<{x: number, y: number} | null>(null);
  const [selectedRule, setSelectedRule] = useState(0);

  const rules = [
    {
      title: '气',
      icon: <Circle className="w-6 h-6" />,
      description: '棋子的"气"是指与棋子直线相连的空交叉点。棋子必须有气才能存活，无气的棋子将被提走。',
      example: '一颗单独的棋子有4口气，位于边线的棋子有3口气，位于角落的棋子只有2口气。'
    },
    {
      title: '提子',
      icon: <X className="w-6 h-6" />,
      description: '当一方的棋子所有的气都被对方占据时，这些棋子就成为死子，被对方从棋盘上提走。',
      example: '包围对方的棋子，使其没有气，即可提走对方的棋子。'
    },
    {
      title: '劫',
      icon: <Info className="w-6 h-6" />,
      description: '"劫"是围棋中的特殊规则。当一方提走对方一子后，对方不能立即提回，必须先在别处下一手。',
      example: '这是为了防止双方在同一位置无限循环提子。'
    }
  ];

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

      gsap.fromTo(boardRef.current,
        { opacity: 0, scale: 0.9 },
        {
          opacity: 1,
          scale: 1,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: boardRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleCellClick = (x: number, y: number) => {
    const existingStone = stones.find(s => s.x === x && s.y === y);
    if (existingStone) {
      setStones(stones.filter(s => s.id !== existingStone.id));
    } else {
      const newStone: Stone = {
        x,
        y,
        color: stones.length % 2 === 0 ? 'black' : 'white',
        id: Date.now().toString()
      };
      setStones([...stones, newStone]);
    }
  };

  const gridSize = 9;
  const cells = Array.from({ length: gridSize }, (_, y) =>
    Array.from({ length: gridSize }, (_, x) => ({ x, y }))
  );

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
              规则
            </h2>
            <p className="text-gray-500 text-lg tracking-widest">
              策略之舞，智慧博弈
            </p>
            <div className="mt-6 flex justify-center">
              <div className="w-24 h-0.5 bg-gradient-to-r from-transparent via-gray-400 to-transparent" />
            </div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-start">
            {/* Interactive Board */}
            <div ref={boardRef} className="relative">
              <div
                className="relative mx-auto"
                style={{
                  width: '100%',
                  maxWidth: '500px',
                  aspectRatio: '1/1',
                  background: 'linear-gradient(135deg, #D4A574 0%, #C19A6B 50%, #A67B5B 100%)',
                  borderRadius: '8px',
                  boxShadow: '0 20px 60px rgba(0,0,0,0.3), inset 0 2px 4px rgba(255,255,255,0.2)',
                  padding: '20px'
                }}
              >
                {/* Grid */}
                <div
                  className="relative w-full h-full"
                  style={{
                    backgroundImage: `
                      linear-gradient(to right, rgba(0,0,0,0.5) 1px, transparent 1px),
                      linear-gradient(to bottom, rgba(0,0,0,0.5) 1px, transparent 1px)
                    `,
                    backgroundSize: `calc(100% / ${gridSize - 1}) calc(100% / ${gridSize - 1})`
                  }}
                >
                  {/* Star points */}
                  {[[2, 2], [2, 6], [4, 4], [6, 2], [6, 6]].map(([x, y]) => (
                    <div
                      key={`star-${x}-${y}`}
                      className="absolute w-2 h-2 bg-black rounded-full"
                      style={{
                        left: `${(x / (gridSize - 1)) * 100}%`,
                        top: `${(y / (gridSize - 1)) * 100}%`,
                        transform: 'translate(-50%, -50%)'
                      }}
                    />
                  ))}

                  {/* Interactive cells */}
                  {cells.flat().map(({ x, y }) => {
                    const stone = stones.find(s => s.x === x && s.y === y);
                    const isHovered = hoveredCell?.x === x && hoveredCell?.y === y;

                    return (
                      <button
                        key={`cell-${x}-${y}`}
                        className="absolute w-8 h-8 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-200"
                        style={{
                          left: `${(x / (gridSize - 1)) * 100}%`,
                          top: `${(y / (gridSize - 1)) * 100}%`,
                          backgroundColor: isHovered ? 'rgba(255,255,255,0.3)' : 'transparent'
                        }}
                        onMouseEnter={() => setHoveredCell({ x, y })}
                        onMouseLeave={() => setHoveredCell(null)}
                        onClick={() => handleCellClick(x, y)}
                        aria-label={`Cell ${x}, ${y}`}
                      >
                        {stone && (
                          <div
                            className={`w-full h-full rounded-full stone-3d transition-transform duration-300 ${
                              stone.color === 'black' ? 'black-stone' : 'white-stone'
                            }`}
                            style={{
                              animation: 'dropIn 0.3s ease-out'
                            }}
                          />
                        )}
                      </button>
                    );
                  })}
                </div>
              </div>

              <p className="text-center text-gray-500 text-sm mt-4">
                点击棋盘放置或移除棋子
              </p>
            </div>

            {/* Rules Explanation */}
            <div className="space-y-6">
              <h3 className="font-calligraphy text-3xl text-gray-800 mb-6">
                围棋三要素
              </h3>

              {rules.map((rule, index) => (
                <button
                  key={rule.title}
                  onClick={() => setSelectedRule(index)}
                  className={`w-full text-left p-6 rounded-lg transition-all duration-300 ${
                    selectedRule === index
                      ? 'bg-white shadow-lg ring-2 ring-gray-200'
                      : 'bg-white/50 hover:bg-white hover:shadow-md'
                  }`}
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-full ${
                      selectedRule === index ? 'bg-gray-800 text-white' : 'bg-gray-200 text-gray-600'
                    }`}>
                      {rule.icon}
                    </div>
                    <div className="flex-1">
                      <h4 className="font-calligraphy text-xl text-gray-800 mb-2">
                        {rule.title}
                      </h4>
                      <p className="text-gray-600 text-sm leading-relaxed mb-2">
                        {rule.description}
                      </p>
                      {selectedRule === index && (
                        <p className="text-gray-500 text-xs italic">
                          {rule.example}
                        </p>
                      )}
                    </div>
                  </div>
                </button>
              ))}

              <div className="mt-8 p-6 bg-gradient-to-br from-gray-800 to-gray-900 rounded-lg text-white">
                <h4 className="font-calligraphy text-xl mb-3">胜负判定</h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  围棋的胜负以双方围地的多少来决定。终局时，计算双方活子所围的空点（目）数，加上提掉的对方棋子数，总和多者为胜。
                </p>
              </div>
            </div>
          </div>
        </div>

        <style>{`
          @keyframes dropIn {
            0% {
              transform: scale(1.5);
              opacity: 0;
            }
            100% {
              transform: scale(1);
              opacity: 1;
            }
          }
        `}</style>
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

export default Rules;
